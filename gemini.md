# Mechspot – Gemini Build Instructions

## Overview

Build a full-stack web application for **Mechspot**, a platform that:

1. Shows **price transparency** for services and parts
2. Helps users find **nearby mechanics**
3. Prevents scams through trust and data

---

## 1. Design Requirements

### Theme:

* Background: #F9F7F7
* Cards: #DBE2EF
* Primary buttons: #3F72AF
* Text: #112D4E

### UI Style:

* Clean
* Minimal
* Mobile-first
* High readability

---

## 2. Core Features

---

## A. PRICE CHECKER SYSTEM

### Behavior:

* User clicks “Check Price”
* Data is fetched from a **static database**

### Database Structure (Static JSON Example):

```
[
  {
    "service": "Tubeless Puncture",
    "min_price": 150,
    "max_price": 300,
    "warning": "Above ₹500 is likely overpricing",
    "tip": "1–2 punctures are normal. 5+ may indicate scam"
  }
]
```

### Requirements:

* Fast retrieval
* Search + dropdown
* Display:

  * Price range
  * Warning
  * Tips

---

## B. GET HELP SYSTEM (CORE LOGIC)

### Step 1: Get User Location

* Ask permission using browser geolocation API
* If denied → allow manual input

---

### Step 2: Fetch Mechanics (Dynamic Database)

### Mechanic Database Structure:

```
[
  {
    "name": "Ramesh Tyre Works",
    "coordinates": { "lat": 19.0760, "lng": 72.8777 },
    "location_name": "Andheri West",
    "reviews": 4.6,
    "jobs_completed": 120
  }
]
```

---

### Step 3: Filter Mechanics

* Calculate distance between:

  * User location
  * Mechanic location

* Remove mechanics:

  * Distance > 10 km

---

### Step 4: Sort Mechanics

* Sort in ascending order based on:

  * Distance (closest first)

---

### Step 5: Display Mechanics

Each mechanic card should show:

* Name
* Location name
* Rating
* Jobs completed
* Distance

---

### Step 6: Book Button

* Each mechanic has a **“Book” button**
* On click:
  → Display mechanic phone number

(No payment integration in MVP)

---

## 3. Functional Flow

### Price Check Flow:

User → Click "Check Price" → Fetch static DB → Display results

---

### Help Flow:

User → Click "Get Help Now"
→ Request location permission
→ Fetch mechanics
→ Filter (<10km)
→ Sort by distance
→ Display list
→ User clicks "Book"
→ Show phone number

---

## 4. Tech Requirements

### Frontend:

* React / Next.js
* Tailwind CSS

### Backend:

* Optional for MVP (can simulate with JSON)

### APIs:

* Google Maps / Geolocation API

---

## 5. Performance Requirements

* Fast load (<2s)
* Mobile optimized
* Minimal API calls

---

## 6. UX Requirements

* Large buttons
* Clear CTAs
* Minimal steps
* Emergency-friendly interface

---

## 7. Security & Privacy

* Ask permission before accessing location
* Do not store location without consent
* Basic privacy notice

---

## 8. MVP Constraints

* No authentication required
* No payments required
* No real-time tracking required
* Static + simple dynamic data only

---

## 9. Output Expectation

Build a working web app with:

* Price checker (static DB)
* Mechanic finder (dynamic filtering + sorting)
* Location-based logic
* Clean UI using provided color palette

---

## 10. Key Principle

Prioritize:

* Speed
* Clarity
* Trust

Over:

* Complexity
* Fancy features
