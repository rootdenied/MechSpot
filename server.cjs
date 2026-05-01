const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const axios = require('axios');
const nodemailer = require('nodemailer');
require('dotenv').config();

const app = express();
const port = 3001;

app.use(cors());
app.use(express.json());

const dbPath = path.resolve(__dirname, 'mechguard_mumbai.db');
const db = new sqlite3.Database(dbPath, sqlite3.OPEN_READONLY, (err) => {
  if (err) {
    console.error("Error opening database:", err.message);
  } else {
    console.log("Connected to the SQLite database.");
  }
});

// Haversine formula in JS
function calculateDistance(lat1, lon1, lat2, lon2) {
  const R = 6371; // Radius of the earth in km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = 
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
    Math.sin(dLon/2) * Math.sin(dLon/2); 
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a)); 
  return R * c; // Distance in km
}

app.get('/api/geocode', async (req, res) => {
  const address = req.query.address;
  const latlng = req.query.latlng;
  if (!address && !latlng) return res.status(400).json({ error: "Address or latlng required" });
  try {
    const queryParam = address ? `address=${encodeURIComponent(address)}` : `latlng=${encodeURIComponent(latlng)}`;
    const url = `https://maps.googleapis.com/maps/api/geocode/json?${queryParam}&key=${process.env.GOOGLE_GEOCODING_API_KEY}`;
    const response = await axios.get(url);
    if (response.data.results && response.data.results.length > 0) {
      const loc = response.data.results[0].geometry.location;
      const place_id = response.data.results[0].place_id;
      res.json({ lat: loc.lat, lng: loc.lng, place_id });
    } else {
      res.status(404).json({ error: "Address not found" });
    }
  } catch (error) {
    res.status(500).json({ error: "Geocoding failed" });
  }
});

app.post('/api/geolocate', async (req, res) => {
  try {
    const url = `https://www.googleapis.com/geolocation/v1/geolocate?key=${process.env.GOOGLE_GEOLOCATION_API_KEY}`;
    const response = await axios.post(url, {});
    res.json({ lat: response.data.location.lat, lng: response.data.location.lng });
  } catch (error) {
    res.status(500).json({ error: "Geolocation failed" });
  }
});

app.get('/api/mechanics/nearby', (req, res) => {
  const userLat = parseFloat(req.query.lat);
  const userLng = parseFloat(req.query.lng);

  if (isNaN(userLat) || isNaN(userLng)) {
    return res.status(400).json({ error: "Invalid coordinates provided." });
  }

  // Fetch all mechanics (assuming dataset is small enough for in-memory sort)
  db.all(`SELECT * FROM mechanics`, [], async (err, rows) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: "Database query failed." });
    }

    if (rows.length === 0) {
      // Return mocked mechanics if DB is empty for demonstration purposes
      console.log("Database is empty. Returning mocked data for demonstration.");
      rows = [
        { id: 1, name: "Ramesh Auto Works", latitude: userLat + 0.01, longitude: userLng + 0.01, phone: "9876543210", rating: 4.8, total_reviews: 124 },
        { id: 2, name: "City Fix Garage", latitude: userLat - 0.02, longitude: userLng + 0.015, phone: "9876543211", rating: 4.5, total_reviews: 89 },
        { id: 3, name: "Quick Tires & Battery", latitude: userLat + 0.005, longitude: userLng - 0.005, phone: "9876543212", rating: 4.9, total_reviews: 312 },
        { id: 4, name: "Sharma Mechanics", latitude: userLat - 0.03, longitude: userLng - 0.02, phone: "9876543213", rating: 4.2, total_reviews: 45 }
      ];
    }

    // Step A: Calculate straight-line distance and sort
    const withDistance = rows.map(m => {
      return {
        ...m,
        haversineDistance: calculateDistance(userLat, userLng, m.latitude, m.longitude)
      };
    });

    withDistance.sort((a, b) => a.haversineDistance - b.haversineDistance);
    const top20 = withDistance.slice(0, 20);

    // Step B & C: Google Routes API for real driving distance/ETA
    try {
      const origins = [{ waypoint: { location: { latLng: { latitude: userLat, longitude: userLng } } } }];
      const destinations = top20.map(m => ({
        waypoint: { location: { latLng: { latitude: m.latitude, longitude: m.longitude } } }
      }));

      const routeBody = {
        origins,
        destinations,
        travelMode: "DRIVE",
        routingPreference: "TRAFFIC_AWARE"
      };

      const routeResponse = await axios.post('https://routes.googleapis.com/distanceMatrix/v2:computeRouteMatrix', routeBody, {
        headers: {
          'Content-Type': 'application/json',
          'X-Goog-Api-Key': process.env.GOOGLE_ROUTES_API_KEY,
          'X-Goog-FieldMask': 'originIndex,destinationIndex,duration,distanceMeters'
        }
      });

      const matrix = routeResponse.data;
      
      const finalSorted = top20.map((m, idx) => {
        const routeData = matrix.find(r => r.destinationIndex === idx);
        
        let drivingDistanceKm = m.haversineDistance; // fallback to haversine if route fails
        let etaMinutes = Math.round((drivingDistanceKm / 25) * 60);

        if (routeData && routeData.distanceMeters !== undefined) {
          drivingDistanceKm = routeData.distanceMeters / 1000;
          etaMinutes = routeData.duration ? Math.round(parseInt(routeData.duration.replace('s', '')) / 60) : etaMinutes;
        }

        return {
          id: m.id,
          name: m.name,
          phone: m.phone,
          rating: m.rating,
          total_reviews: m.total_reviews,
          latitude: m.latitude,
          longitude: m.longitude,
          distance_km: drivingDistanceKm,
          eta_minutes: etaMinutes,
          verified: m.total_reviews > 50,
          top_rated: m.rating >= 4.7
        };
      });

      // Sort by ascending driving ETA (or distance if ETA is identical)
      finalSorted.sort((a, b) => a.eta_minutes - b.eta_minutes || a.distance_km - b.distance_km);

      res.json(finalSorted);

    } catch (error) {
      console.error("Routes API Error:", error.response?.data || error.message);
      // Fallback to Haversine sorted data if API fails
      res.json(top20.map(m => ({
        ...m,
        distance_km: m.haversineDistance,
        eta_minutes: Math.round((m.haversineDistance / 25) * 60),
        verified: m.total_reviews > 50,
        top_rated: m.rating >= 4.7
      })));
    }
  });
});

app.post('/api/partner/apply', async (req, res) => {
  const { name, phone, location, speciality } = req.body;
  
  if (!name || !phone || !location || !speciality) {
    return res.status(400).json({ error: "All fields are required" });
  }

  // If email credentials are not set, just mock the success so the frontend doesn't break during demos
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    console.log("=========================================");
    console.log("EMAIL CREDENTIALS MISSING IN .env");
    console.log("Simulating email send for application:");
    console.log(`Name: ${name}, Phone: ${phone}, Location: ${location}, Speciality: ${speciality}`);
    console.log("=========================================");
    return res.status(200).json({ message: "Application received (email simulated due to missing config)." });
  }

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  });

  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: 'pratik.dandwate@somaiya.edu',
    subject: `New Mech Spot Partner Application - ${name}`,
    text: `
You have received a new partner application.

Name/Garage: ${name}
Contact: ${phone}
Location: ${location}
Speciality: ${speciality}

Please review this application.
    `,
    html: `
      <h2>New Mech Spot Partner Application</h2>
      <p><strong>Name/Garage:</strong> ${name}</p>
      <p><strong>Contact:</strong> ${phone}</p>
      <p><strong>Location:</strong> ${location}</p>
      <p><strong>Speciality:</strong> ${speciality}</p>
    `
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log(`Email successfully sent for application: ${name}`);
    res.status(200).json({ message: "Application received and email sent." });
  } catch (error) {
    console.error("Error sending email:", error);
    res.status(500).json({ error: "Failed to send email" });
  }
});

app.listen(port, () => {
  console.log(`Mechspot Backend running on http://localhost:${port}`);
});
