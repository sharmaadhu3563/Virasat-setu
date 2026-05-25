# Bhushan Lab Website - Client Simulation Portal

Welcome to the official, ultra-premium single-page application (SPA) website for **Bhushan Lab**. 

This repository houses a clean, high-performance, responsive clinical diagnostics website. It is built using **HTML5, modern Vanilla CSS (featuring full CSS variable theme matrices, glassmorphism, responsive grids, and transitions)**, and **modular Vanilla JavaScript**. It has **zero external package dependencies** and operates completely client-side, making it immediately executable in any browser by simply double-clicking `index.html`.

---

## 🌟 Premium Features

### 1. Smart Diagnostic Catalog
- Search and filter diagnostic tests or profiles dynamically (Complete Blood Count, Thyroid profile, Fasting glucose, Lipids, Vitamins, COVID RT-PCR).
- Filter tests instantly by health categories using visual chips.
- Clear information on parameters included, turnaround times (TAT), and patient preparation protocols (e.g. fasting guidelines).

### 2. Multi-step Appointment Booking Wizard
- **Demographics Form**: Gathers patient name, age, gender, contact info, and collection preference (Lab Walk-in vs. Home Sample Collection).
- **Cart Summary & Coupons**: Automatically applies a **15% Custom Combo Discount** if 3 or more individual tests are added. Supports validation and stacking of custom promotional coupon codes (e.g., `BHUSHAN50`, `WELCOME20`).
- **Calendar & Slot Picker**: Visual calendar date constraint check (min today) and time slot grid selection.
- **Success Checkmark**: SVG-animated tick leading to a digital receipt summary ticket containing references and totals.

### 3. Patient Portal
- Simulated secure login using mobile number & Patient/Booking ID.
- **Appointments Tracker**: Shows active status logs (*Scheduled*, *Sample Collected*, *Processing*, *Completed*).
- **Interactive Report Card**: Once clinical reports are released, patients can click to view a high-fidelity diagnostic layout featuring clinical signatures, reference ranges, and **automated color-coded observed flags (Low: Yellow, Normal: Green, High: Red)**.
- **Biomarker Trends Tracker**: Interactive SVG-rendered line chart mapping historical variations for major markers (Hemoglobin, Sugar, Cholesterol, TSH) over multiple booking timelines! Contains normal-range shading overlays and point metrics labels.

### 4. Admin Management Dashboard
- **Bookings Status Board**: Full table tracking patient checkouts, paid invoices, address logs, and clinical progress.
- **State Transition Control**: Update statuses in real-time.
- **Biomarker Compiler Modal**: Act as a medical technologist! Input numerical clinical findings for patient bookings, save, and instantly release diagnostic reports showing automated healthy markers and trend plots.
- **Discount Campaigns Panel**: Add new promotional coupon codes, edit parameters, and see them immediately accepted in the booking engine checkout drawer!
- **Catalog Editor Directory**: Add, modify, or remove diagnostic tests, prices, and guidelines.

---

## 🚀 How to Run the App

1. Navigate to the project root directory.
2. Locate the [index.html](file:///c:/Users/Adhav%20Sharma/OneDrive/Documents/Lab/index.html) file.
3. **Double-click `index.html`** to open it instantly in your web browser of choice (Chrome, Edge, Safari, Firefox).
4. No installation, `npm install`, or server setup required! All data is initialized using realistic mock data, and persistent changes are fully saved inside your browser's `localStorage` (it will remain saved even if you refresh or close the tab).

---

## 🔑 Demonstration Credentials

To review the patient portal or play around with simulated workflows immediately:

- **Patient Mobile Number**: `9876543210`
- **Initial Booking ID**: `BL-1001` (Active Completed Report)
- **Older Booking ID**: `BL-1000` (Older Completed Report for Trend Plotting)

*Tip: You can also open the "Book Tests" tab, schedule a brand new booking, note your new Booking ID, switch to the "Lab Management" tab, click "Compile Results" to enter values, and log in to the Patient Portal to view the custom generated report!*

---

## 📁 File Structure
- `index.html`: Unified single-page viewport structure containing layouts, panels, wizards, modals, and print frames.
- `assets/styles.css`: Deep styling system featuring dark mode configurations, CSS variables, glass cards, sliders, grids, modal backdrops, and `@media print` rules.
- `assets/app.js`: Master state management, routing system, shopping cart, promo codes validation, SVG trend charts, and admin managers.
- `assets/logo.png`: Premium generated branding logo.
