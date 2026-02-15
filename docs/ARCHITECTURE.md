# Architecture & Tech Stack

## Overview
This document outlines the technical architecture for the "Master Islamic Calendar" application. The application is designed to be offline-first, privacy-focused, and high-performance, adhering to Clean Architecture principles.

## Tech Stack

*   **Framework:** React Native (Expo) or Flutter. (This documentation assumes a React Native implementation for the Proof of Concept, but the principles apply to Flutter as well).
*   **Language:** TypeScript
*   **Architecture:** Clean Architecture (Presentation, Domain, Data layers)
*   **State Management:** Zustand or Redux Toolkit (for React Native), BLoC or Riverpod (for Flutter).
*   **Local Database:** SQLite (via `expo-sqlite` or `react-native-quick-sqlite`) or WatermelonDB.
*   **Notifications:** `expo-notifications` or `flutter_local_notifications`.
*   **Date/Time:** `date-fns` or `Luxon` + Custom Hijri Engine (based on Umm Al-Qura algorithms).
*   **Location:** `expo-location` (for one-time coordinate fetching) or manual entry.
*   **UI Library:** `Restyle` (Shopify) or `Tamagui` for React Native; Material 3 for Flutter.

## High-Level Architecture Diagram

```mermaid
graph TD
    subgraph "Presentation Layer (UI)"
        UI[Screens & Widgets]
        VM[View Models / State Management]
    end

    subgraph "Domain Layer (Business Logic)"
        UC[Use Cases / Interactors]
        Entities[Entities (PrayerTimes, Event, CalendarDay)]
        RepoInterfaces[Repository Interfaces]
    end

    subgraph "Data Layer (Infrastructure)"
        RepoImpl[Repository Implementations]
        DataSources[Data Sources]
        LocalDB[(Local Database - SQLite)]
        AstroEngine[Astronomical Calculation Engine]
        Prefs[Shared Preferences / Secure Storage]
    end

    UI --> VM
    VM --> UC
    UC --> RepoInterfaces
    UC --> Entities
    RepoImpl --> RepoInterfaces
    RepoImpl --> DataSources
    DataSources --> LocalDB
    DataSources --> AstroEngine
    DataSources --> Prefs
```

## Layer Details

### 1. Domain Layer (The Core)
*   **Entities:** Pure TypeScript/Dart classes representing the core business objects (e.g., `PrayerTime`, `HijriDate`, `CalendarEvent`).
*   **Repositories (Interfaces):** Abstract definitions of how data is accessed (e.g., `ICalendarRepository`, `IPrayerTimesRepository`).
*   **Use Cases:** Specific business rules (e.g., `CalculatePrayerTimesUseCase`, `ConvertGregorianToHijriUseCase`, `GetUpcomingEventsUseCase`).

### 2. Data Layer (The Implementation)
*   **Repositories (Implementation):** Concrete classes that implement the interfaces defined in the Domain layer. They coordinate data fetching from local DB or calculation engines.
*   **Data Sources:**
    *   **LocalDatabase:** SQLite wrapper for storing user events, settings, and cached data.
    *   **AstroEngine:** A pure logic module for calculating prayer times and Hijri dates locally without API calls.
    *   **KeyValueStorage:** For simple settings (theme, language, location coordinates).

### 3. Presentation Layer (The UI)
*   **Screens:** The visual components (Daily View, Monthly View, Settings).
*   **State Management:** Handles the UI state and communicates with the Domain layer via Use Cases.
*   **Localization:** i18n support for Arabic (RTL) and English (LTR).

## Key Modules

### Hijri Engine
A dedicated module responsible for:
*   Converting between Gregorian and Hijri dates.
*   Supporting Umm Al-Qura and other calculation methods.
*   Handling moon sighting adjustments (if manual adjustment is allowed).

### Prayer Times Engine
*   Calculates prayer times based on coordinates and selected calculation method (ISNA, MWL, Umm Al-Qura, etc.).
*   Calculates Qibla direction.
*   **Constraint:** Must run offline.

### Notification Manager
*   Schedules local notifications for Adhan and calendar events.
*   Handles background tasks if necessary (e.g., rescheduling alarms after reboot).

## Security & Privacy
*   **No Analytics:** No tracking SDKs.
*   **Local Storage:** All user data resides on the device.
*   **Permissions:** Request Location only when needed (and allow manual override).

## Performance Goals
*   **App Launch:** < 500ms.
*   **Scroll Performance:** 60fps (using virtualization for calendar lists).
*   **Battery:** Minimal background processing.
