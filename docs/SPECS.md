# Ready-to-Code Specifications

## Project Setup
*   **Name:** `MasterIslamicCalendar`
*   **Package ID:** `com.masterislamiccalendar.app`
*   **Framework:** React Native (Expo SDK 50+)
*   **Language:** TypeScript 5.x
*   **State Management:** Zustand
*   **Navigation:** Expo Router (v3)

## Directory Structure (Clean Architecture)
```
src/
├── app/                 # Expo Router screens
│   ├── (tabs)/          # Main tab navigation
│   │   ├── index.tsx    # Home/Calendar
│   │   ├── qibla.tsx    # Qibla Compass
│   │   ├── events.tsx   # Events List
│   │   └── settings.tsx # Settings
│   ├── _layout.tsx      # Root layout
│   └── onboarding/      # Onboarding flow
├── core/                # Core utilities & constants
│   ├── theme/           # Colors, Typography, Spacing
│   ├── i18n/            # Localization (Ar/En)
│   └── utils/           # Date formatters, etc.
├── data/                # Data Layer
│   ├── data_sources/    # Local DB, API (if any), Preferences
│   │   ├── local_db.ts  # SQLite wrapper
│   │   └── astro_engine.ts # Prayer calculation logic
│   ├── models/          # Data Transfer Objects (DTOs)
│   └── repositories/    # Repository Implementations
├── domain/              # Domain Layer
│   ├── entities/        # Core Business Objects
│   ├── repositories/    # Repository Interfaces
│   └── use_cases/       # Business Logic (Interactors)
└── presentation/        # UI Components (Atomic Design)
    ├── atoms/           # Buttons, Text, Icons
    ├── molecules/       # Cards, List Items
    └── organisms/       # Complex widgets (Calendar Grid)
```

## Key Dependencies
*   `expo`
*   `expo-router`
*   `expo-sqlite`
*   `expo-location`
*   `expo-notifications`
*   `expo-sensors` (Magnetometer for Qibla)
*   `zustand` (State)
*   `date-fns` (Date manipulation)
*   `i18next` (Localization)
*   `lottie-react-native` (Animations)
*   `adhan` (Prayer times calculation - or custom implementation)

## Implementation Steps (MVP)

### 1. Foundation
1.  Initialize Expo project with TypeScript.
2.  Set up `src` directory structure.
3.  Configure `eslint` and `prettier`.
4.  Install core dependencies.

### 2. Domain Layer
1.  Define `PrayerTime` entity.
2.  Define `CalendarEvent` entity.
3.  Create `IPrayerTimesRepository` interface.
4.  Create `ICalendarRepository` interface.

### 3. Data Layer
1.  Implement `AstroEngine` using `adhan` library logic.
2.  Implement `LocalDatabase` using `expo-sqlite`.
3.  Implement `PrayerTimesRepository` to fetch from `AstroEngine`.
4.  Implement `CalendarRepository` to fetch from `LocalDatabase`.

### 4. Presentation Layer
1.  Set up Theme (Light/Dark) and Typography (Amiri/Cairo).
2.  Create basic UI components (Button, Card, Text).
3.  Implement `HomeViewModel` (Zustand store).
4.  Build `HomeScreen` with Calendar Grid and Prayer Times list.
5.  Build `SettingsScreen` for location and calculation method.

### 5. Testing & Polish
1.  Verify prayer times against known standards.
2.  Test offline functionality (Airplane mode).
3.  Check performance (render times).
