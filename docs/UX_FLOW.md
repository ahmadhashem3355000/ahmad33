# UX Flow & User Journey

## Overview
This document details the user experience flow for the "Master Islamic Calendar" application, focusing on simplicity, elegance, and spiritual connection.

## User Personas
*   **The Devout Muslim:** Needs accurate prayer times, Qibla direction, and Hijri dates for religious observances.
*   **The Busy Professional:** Needs a reliable calendar for scheduling meetings and events, with Hijri date integration.
*   **The Global Traveler:** Needs prayer times that adjust automatically (or manually) to new locations without internet.

## Core User Flows

### 1. Onboarding (First Launch)
**Goal:** Set up essential preferences quickly and respectfully.

1.  **Welcome Screen:**
    *   Minimalist logo animation.
    *   "Bismillah" or welcoming phrase.
    *   Language Selection (Arabic/English).

2.  **Location Setup:**
    *   **Option A:** "Use Current Location" (Request Permission).
    *   **Option B:** "Select Manually" (Search offline database of major cities).
    *   *Explanation:* "We use your location only to calculate accurate prayer times. No data leaves your device."

3.  **Calculation Method (Optional/Advanced):**
    *   Auto-detect based on location (e.g., Saudi Arabia -> Umm Al-Qura).
    *   "Customize Later" button.

4.  **Notification Preferences:**
    *   Enable Adhan notifications? (Yes/No).
    *   Enable Calendar event reminders? (Yes/No).

5.  **Theme Selection:**
    *   Light / Dark / System Default.

6.  **Completion:**
    *   "You are all set." -> Navigate to Home.

### 2. Main Dashboard (Home)
**Goal:** Provide immediate access to the most critical information.

*   **Header:**
    *   Current Date (Hijri & Gregorian).
    *   Next Prayer Time & Countdown.
    *   Location Name.
*   **Body (Calendar View):**
    *   **Monthly View (Default):** Swipeable calendar grid.
    *   **Today's Events:** List of events below the calendar.
    *   **Prayer Times List:** Visual timeline of the day's prayers.
*   **Footer (Navigation Bar):**
    *   **Calendar:** (Active)
    *   **Qibla:** Compass view.
    *   **Events:** List of upcoming religious & personal events.
    *   **Settings:** App configuration.

### 3. Calendar Interaction
**Goal:** Seamless navigation and event management.

*   **Switch Views:** Tap on "Month" to switch to "Week" or "Day" view.
*   **Date Selection:** Tap a date to see details.
*   **Add Event:**
    *   Floating Action Button (+) -> "New Event".
    *   Title, Date (Gregorian or Hijri input), Time, Reminder.
    *   "Is this a recurring event?" (Yearly, Monthly).

### 4. Qibla Direction
**Goal:** Accurate direction finding offline.

*   **Visual:** Minimalist compass needle pointing to Kaaba.
*   **Feedback:** Haptic feedback when aligned.
*   **Calibration:** Instructions if sensor accuracy is low.
*   **Map Mode:** (Optional) 2D map showing line from user to Makkah (requires offline map data or cached tiles).

### 5. Settings & Customization
**Goal:** Deep personalization.

*   **Prayer Times:**
    *   Calculation Method (MWL, ISNA, Egypt, Umm Al-Qura, Karachi, Tehran, Jafari).
    *   Asr Method (Standard/Hanafi).
    *   Manual Adjustments (Minutes +/- for each prayer).
*   **Notifications:**
    *   Adhan Sound Selection (Mishary, Makkah, Madinah, Beep).
    *   Pre-Adhan Reminder (10 mins before).
*   **Appearance:**
    *   App Icon (Select from presets).
    *   Theme Colors.
*   **Data:**
    *   Export/Import Data (Backup).
    *   "Reset App".

## UX Principles
*   **Spiritual Minimalism:** Use whitespace, elegant typography (Amiri/Cairo), and subtle Islamic geometric patterns.
*   **Accessibility:** High contrast options, scalable text.
*   **Feedback:** Immediate visual/haptic response to all actions.
*   **Privacy:** Reassure user that data is local.
