# Prompt: Generate Mechspot "Check Prices" Database

**System Role:** You are an expert automotive pricing analyst familiar with the local auto repair and spare parts market in Mumbai and Thane, India.

**Objective:** Generate a comprehensive, realistic list of 40 to 50 of the most common car and motorcycle repair services, maintenance tasks, and minor spare parts. This data will populate the "Check Prices" UI on the Mechspot platform.

## 🚨 Crucial Pricing Logic (The 20% Anti-Scam Rule)
The internet and authorized service centers often display inflated prices. Mechspot is built on trust and fair local market rates.
1. Research the standard, slightly inflated real-world prices for the Mumbai/Thane region.
2. **Apply a flat 20% discount** to those standard prices to represent our "Verified Fair Market Rate".
3. All prices must be output in Indian Rupees (₹) representing this discounted, fair range.

## 📋 Sorting & Categorization Requirement
The list **MUST be ordered by frequency/commonality**. The issues a driver faces most often (punctures, dead batteries, blown fuses, wiper replacements) must be at the very top. Deeper mechanical work (clutch overhauls, AC condenser replacements) should be at the bottom.

Please group the 40-50 items into these categories, ordered from most common to least:
1. Emergency Roadside (Tires, Battery, Keys)
2. Routine Consumables (Wipers, Bulbs, Fuses, Fluids)
3. Routine Maintenance (Oil change, Filters)
4. Brake & Suspension Wear and Tear
5. AC & Cooling System
6. Transmission & Engine Minor Works

## 📝 Required Data Structure per Item
For each of the 40-50 items, provide:
*   **Service/Part Name:** (e.g., "Front Brake Pad Replacement - Hatchback")
*   **Fair Price Range:** (e.g., "₹800–1,200" - *Remember the 20% discount rule!*)
*   **Official Advisory:** A 1-2 sentence tip protecting the user from common mechanic scams related to this specific job.

---

### Example Output Pattern to Follow:

**Category 1: Emergency Roadside (Most Common)**

*   **Name:** Tubeless Puncture Repair (Car)
*   **Price:** ₹100–150
*   **Official Advisory:** Above ₹200 is likely overpricing. 1–2 punctures from a single nail is normal. If a mechanic claims 5+ punctures, it may indicate a scam.

*   **Name:** Battery Jumpstart
*   **Price:** ₹250–400
*   **Official Advisory:** Do not pay more than ₹500 for a standard jumpstart. Ensure the mechanic tests the battery health before you agree to buy a whole new battery.

*   **Name:** Headlight Bulb Replacement (Halogen)
*   **Price:** ₹150–250 (Labor + Bulb)
*   **Official Advisory:** Mechanics often try to upsell expensive LED kits. If only one bulb is fused, a standard halogen replacement takes 5 minutes and costs under ₹300.

*(Continue generating the remaining 40-45 items following this exact structure, ensuring the 20% price reduction is applied to your market knowledge).*