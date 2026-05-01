# Antigravity Task: Autonomous Mechanic Data Pipeline

## 1. Context & Operational Model
This task requires autonomous execution across the editor, terminal, and browser. The goal is to build and run a complete data pipeline that fetches local mechanic data using the official Google Places API and pipes it directly into our backend.

## 2. Agent Permissions & Environment Setup
* **Terminal Access:** APPROVED. You have permission to use the terminal to install necessary dependencies (e.g., `requests` and `python-dotenv` for Python, or `axios` and `dotenv` for Node.js) required to execute the API calls.
* **Browser Access:** APPROVED. (Restricted to reviewing generated JSON outputs or debugging API endpoint responses).
* **Workspace Isolation:** Build and execute the pipeline entirely within the current active directory.

## 3. Prerequisites & Integrations
* **Google Places API Key:** The API key to use is `AIzaSyCQhWLK9tZBxyNF7eeBUR5Jpf6Y8KQc1VY`. 
  * *Agent Instruction:* Immediately read this key and initialize a `.env` file to store it securely. **Do NOT hardcode the key in any of the scripts you generate.**
* **MCP Integration:** Attempt to connect to the local database via the Model Context Protocol (MCP) to dump the extracted mechanic data directly into the backend. 
* **Fallback:** If MCP connection fails or is unavailable, fallback to exporting the data as a local JSON file.

## 4. Search Parameters & API Requirements
Write and execute a robust script that fulfills the following:
1. **Endpoint:** Target the Google Places API (New) endpoint for nearby searches.
2. **Search Criteria:** Look for businesses categorized as `car_repair` or "auto mechanic" near Thane, Maharashtra. 
3. **FieldMask Extraction:** Extract *only* the following data points to minimize payload size and token usage:
    * `displayName.text` (Business Name)
    * `location` (Latitude and Longitude coordinates)
    * `nationalPhoneNumber` (Contact Number)
    * `rating` (Overall Star Rating)
    * `userRatingCount` (Total Reviews)
4. **Pagination:** Autonomously handle the `nextPageToken` to retrieve the maximum allowed batches of mechanics.

## 5. Execution Steps & Deliverables
1. Initialize the environment and install dependencies via terminal.
2. Write the API extraction script.
3. Execute the data pipeline autonomously.
4. Route the final data through MCP to the database, or save it as `mechanics_data.json` in the root directory.
5. **Final Artifact:** Generate a summary report Artifact detailing the execution status, any connection issues, and the total number of mechanics successfully processed.