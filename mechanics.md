# 📍 Mechanics Location & Routing UI Specs

## 1. User Location Display (Live Feedback)
When the user grants location permission and the app successfully fetches their GPS coordinates, provide immediate visual feedback next to the address input bar.

* **Placement:** Directly beside (or immediately below) the "Enter your current address" input field.
* **UI Text:** Display the text exactly as: *"Your location is: `[Latitude], [Longitude]`"*
* **Hyperlink:** The coordinates themselves must be a clickable link that opens Google Maps in a new tab so the user can verify their detected location.
* **Link Construction:** Use the standard Google Maps query URL:
  `https://www.google.com/maps/search/?api=1&query={latitude},{longitude}&query_place_id={place_id}`
* **Styling Note:** Use a subtle primary blue (`#0052FF`) for the link text to maintain the White & Blue "Clinical Trust" aesthetic.

## 2. Mechanic Pinpoint Links (Database Integration)
When the app renders the list of nearby mechanics from the SQLite database, provide a foolproof way for the user to see the exact location of the garage on a map.

* **Data Source:** You already have this data. Do not make a new API call. Extract the `latitude` and `longitude` fields directly from the `mechanics` SQLite table for each rendered card.
* **UI Placement:** Inside the Mechanic Card, wrap the location pin icon (or add a "View on Map" text link next to the distance metric).
* **Hyperlink:** When clicked, it must launch the native Google Maps app (on mobile) or a new tab (on desktop) with a pin dropped exactly on the mechanic's coordinates.
* **Link Construction:** Use the Google Maps Search URL structure for cross-platform compatibility:
  `https://www.google.com/maps/search/?api=1&query=[MECHANIC_LATITUDE],[MECHANIC_LONGITUDE]`

## 3. Execution Rules for Antigravity Agent
* **Zero Additional API Calls:** Construct these URLs entirely dynamically on the frontend using string interpolation with the coordinates you already possess in state/database. 
* **Dynamic Updates:** Ensure the user's location link dynamically appears only *after* the browser Geolocation promise resolves successfully.