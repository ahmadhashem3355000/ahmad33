# Database Schema (SQLite)

## Overview
This document defines the database schema for the "Master Islamic Calendar" application. The database is designed to be lightweight, efficient, and capable of handling offline data storage for events, settings, and cached prayer times.

## Tables

### 1. `settings`
Stores global application settings.

| Column Name | Data Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `key` | TEXT | PRIMARY KEY | Unique setting key (e.g., 'calculation_method', 'theme'). |
| `value` | TEXT | NOT NULL | JSON stringified value or simple string. |
| `updated_at` | INTEGER | | Timestamp of last update. |

### 2. `locations`
Stores user-defined locations for prayer time calculations.

| Column Name | Data Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | INTEGER | PRIMARY KEY AUTOINCREMENT | Unique location ID. |
| `name` | TEXT | NOT NULL | User-friendly name (e.g., "Home", "Work"). |
| `latitude` | REAL | NOT NULL | Latitude coordinate. |
| `longitude` | REAL | NOT NULL | Longitude coordinate. |
| `timezone` | TEXT | NOT NULL | Timezone identifier (e.g., "Asia/Riyadh"). |
| `is_current` | INTEGER | DEFAULT 0 | Boolean (0/1) indicating if this is the active location. |
| `created_at` | INTEGER | | Timestamp of creation. |

### 3. `events`
Stores user-created calendar events.

| Column Name | Data Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | INTEGER | PRIMARY KEY AUTOINCREMENT | Unique event ID. |
| `title` | TEXT | NOT NULL | Event title. |
| `description` | TEXT | | Optional description. |
| `start_time` | INTEGER | NOT NULL | Unix timestamp (UTC) for event start. |
| `end_time` | INTEGER | NOT NULL | Unix timestamp (UTC) for event end. |
| `is_all_day` | INTEGER | DEFAULT 0 | Boolean (0/1). |
| `location_id` | INTEGER | FOREIGN KEY (locations.id) | Optional link to a location. |
| `recurrence_rule` | TEXT | | RRULE string (RFC 5545) for recurring events. |
| `hijri_date` | TEXT | | Optional Hijri date string (e.g., "1445-09-01") for Hijri-based recurrence. |
| `color` | TEXT | | Hex color code for the event. |
| `created_at` | INTEGER | | Timestamp of creation. |

### 4. `notifications`
Stores scheduled local notifications to ensure they persist across reboots (if platform requires rescheduling).

| Column Name | Data Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | INTEGER | PRIMARY KEY AUTOINCREMENT | Unique notification ID. |
| `event_id` | INTEGER | FOREIGN KEY (events.id) | Link to the event. |
| `trigger_time` | INTEGER | NOT NULL | Unix timestamp for when the notification should fire. |
| `title` | TEXT | NOT NULL | Notification title. |
| `body` | TEXT | | Notification body. |
| `sound` | TEXT | | Sound file name. |
| `status` | TEXT | DEFAULT 'pending' | 'pending', 'delivered', 'cancelled'. |

### 5. `prayer_adjustments`
Stores manual adjustments for prayer times per location.

| Column Name | Data Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `location_id` | INTEGER | FOREIGN KEY (locations.id) | Link to the location. |
| `prayer_name` | TEXT | NOT NULL | 'Fajr', 'Sunrise', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'. |
| `offset_minutes` | INTEGER | DEFAULT 0 | Positive or negative minutes to adjust. |
| `PRIMARY KEY` | (location_id, prayer_name) | | Composite primary key. |

## Indexes
*   `CREATE INDEX idx_events_start_time ON events(start_time);` - For faster querying of events in a date range.
*   `CREATE INDEX idx_notifications_trigger_time ON notifications(trigger_time);` - For efficient scheduling checks.

## Migration Strategy
*   Use a versioning system (e.g., `user_version` pragma in SQLite) to handle schema upgrades.
*   On app start, check current DB version and apply necessary SQL migration scripts sequentially.
