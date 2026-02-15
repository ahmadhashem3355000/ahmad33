# Astronomical Calculation Algorithms

## Overview
This document details the mathematical and astronomical algorithms used for calculating prayer times and Hijri dates. The implementation will be based on established libraries like `adhan-js` (or a custom port of `Adhan` library) and `umm-al-qura-calendar`.

## 1. Prayer Times Calculation

### Core Algorithm
The calculation of prayer times is based on the position of the sun relative to the observer's location on Earth.

**Inputs:**
*   Latitude ($L$)
*   Longitude ($\lambda$)
*   Timezone ($Z$)
*   Date ($D$)
*   Elevation ($H$) (Optional, for high altitude adjustment)

**Key Solar Parameters:**
1.  **Julian Day ($JD$):** Continuous count of days from the beginning of the Julian Period.
2.  **Solar Declination ($\delta$):** The angle between the rays of the sun and the plane of the earth's equator.
3.  **Equation of Time ($EoT$):** The difference between apparent solar time and mean solar time.

### Formulas

**1. Dhuhr (Noon):**
Time when the sun reaches its highest point in the sky (meridian transit).
$$T_{Dhuhr} = 12 + Z - (\lambda / 15) - EoT$$

**2. Sunrise / Sunset:**
Calculated when the geometric center of the sun is $0.833^\circ$ below the horizon (to account for refraction and semi-diameter).
$$T = T_{Dhuhr} \pm \frac{1}{15} \arccos\left(\frac{-\sin(0.833^\circ) - \sin(L)\sin(\delta)}{\cos(L)\cos(\delta)}\right)$$

**3. Fajr & Isha:**
Calculated based on the sun's depression angle below the horizon. The angle varies by calculation method.
$$T = T_{Dhuhr} \pm \frac{1}{15} \arccos\left(\frac{-\sin(\alpha) - \sin(L)\sin(\delta)}{\cos(L)\cos(\delta)}\right)$$
*   Where $\alpha$ is the depression angle (e.g., $18^\circ$ for MWL Fajr).

**4. Asr:**
Calculated when the shadow length ($s$) of an object equals the length of the object ($1$) plus the shadow length at noon.
$$A = \text{arccot}(t + \tan(|L - \delta|))$$
*   **Standard (Shafi, Maliki, Hanbali):** $t = 1$
*   **Hanafi:** $t = 2$
$$T_{Asr} = T_{Dhuhr} + \frac{1}{15} \arccos\left(\frac{\sin(\text{arccot}(t + \tan(|L - \delta|))) - \sin(L)\sin(\delta)}{\cos(L)\cos(\delta)}\right)$$

### Calculation Methods (Angles)

| Method | Fajr Angle | Isha Angle | Region |
| :--- | :--- | :--- | :--- |
| **Muslim World League (MWL)** | 18° | 17° | Europe, Far East, Parts of USA |
| **Islamic Society of North America (ISNA)** | 15° | 15° | North America (US, Canada) |
| **Egyptian General Authority of Survey** | 19.5° | 17.5° | Africa, Syria, Lebanon |
| **Umm Al-Qura (Makkah)** | 18.5° | 90 min after Maghrib (120 in Ramadan) | Arabian Peninsula |
| **University of Islamic Sciences, Karachi** | 18° | 18° | Pakistan, Bangladesh, India, Afghanistan |
| **Institute of Geophysics, University of Tehran** | 17.7° | 14° | Iran, Some Shia communities |
| **Shia Ithna-Ashari (Jafari)** | 16° | 14° | Some Shia communities |

## 2. Hijri Calendar Calculation

### Umm Al-Qura Algorithm
The official calendar of Saudi Arabia. It is based on astronomical calculation of the moon sighting.
*   **Criterion:** The new moon must be born before sunset at Makkah, and moonset must be after sunset.
*   **Implementation:** Use a pre-computed lookup table or a specialized library (like `hijri-date` or `umm-al-qura-calendar` package) that implements the official algorithm.

### Tabular Islamic Calendar (Arithmetic)
A rule-based variation used for approximation when sighting data is unavailable.
*   **Cycle:** 30 years.
*   **Leap Years:** 11 leap years of 355 days in a 30-year cycle.
*   **Formula:** $(11H + 14) \pmod{30}$ (remainder < 11 implies leap year).

## 3. Qibla Direction

### Great Circle Formula
Calculates the shortest path (geodesic) from a point to the Kaaba.
**Kaaba Coordinates:**
*   Latitude ($L_K$): $21.4225^\circ N$
*   Longitude ($\lambda_K$): $39.8262^\circ E$

**Formula:**
$$Q = \arctan2\left(\sin(\lambda_K - \lambda), \cos(L)\tan(L_K) - \sin(L)\cos(\lambda_K - \lambda)\right)$$
*   Result is the angle from True North (clockwise).
*   **Magnetic Declination:** Must be applied to convert True North to Magnetic North for compass usage.
