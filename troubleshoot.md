# 📍 Troubleshooting User Location Fetching in Mech Spot

If your application is stuck on "Using network triangulation fallback..." or failing to fetch the user's location, it means the primary HTML5 Geolocation API has failed or timed out, and the secondary fallback (likely the Google Geolocation API) is either improperly configured or blocked.

Here is a comprehensive checklist to diagnose and fix the issue.

---

## 1. Browser Permission Issues (The Most Common Cause)
The browser's built-in `navigator.geolocation` API requires explicit user consent.

*   **Symptom:** The request immediately fails or times out.
*   **Fix:**
    *   **HTTPS Requirement:** Browsers *strictly block* geolocation requests on non-secure (`http://`) connections. Ensure your site is served over `https://` (or `localhost` for testing).
    *   **Prompt Blocked:** Check if the user accidentally blocked location access. Look for the "location blocked" icon in the browser's URL bar.
    *   **UX Improvement:** Before calling the API, show a pre-prompt explaining *why* you need their location (e.g., "We need your location to find the nearest mechanic"). This drastically increases the acceptance rate.

## 2. HTML5 Geolocation Timeout
Sometimes, the device struggles to get a GPS lock, causing the request to hang indefinitely.

*   **Symptom:** The loading spinner spins forever without an error message.
*   **Fix:** Add explicit timeout and high-accuracy options to your request.

```javascript
// Example fix for HTML5 Geolocation
navigator.geolocation.getCurrentPosition(
  successCallback,
  errorCallback,
  {
    enableHighAccuracy: true, // Forces GPS over IP-based location
    timeout: 10000,           // Abort after 10 seconds if no signal
    maximumAge: 0             // Don't use a cached location
  }
);