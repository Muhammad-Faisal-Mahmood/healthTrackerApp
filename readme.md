# Health Tracker Mobile Application

A cross-platform React Native mobile application for tracking and monitoring personal health metrics including heart rate, blood pressure, oxygen saturation (SpO₂), temperature, and symptoms.

## Table of Contents

- [Features](#features)
- [Setup Instructions](#setup-instructions)
- [Architecture Overview](#architecture-overview)
- [Design Decisions](#design-decisions)
- [Assumptions Made](#assumptions-made)
- [Known Limitations](#known-limitations)

---

## Features

### Core Functionality

- **User Authentication**: Simple credential-based login system with persistent sessions
- **Health Data Entry**: Record multiple health metrics in a single entry
  - Heart Rate (BPM)
  - Blood Pressure (Systolic/Diastolic)
  - SpO₂ (Oxygen Saturation %)
  - Body Temperature (°C)
  - Symptoms selection from predefined list
  - Optional notes
- **Data Persistence**: Automatic saving using AsyncStorage
- **Health Monitoring Dashboard**: View latest health entry with abnormal value highlighting
- **Historical Data**: Browse past entries with sorting capabilities (newest/oldest first)
- **Alert System**: Automatic detection and warning for abnormal health values
- **External API Integration**: Mock API screen demonstrating REST API consumption

### Validation & Safety

- Real-time form validation with user-friendly error messages
- Abnormal value detection based on medical thresholds:
  - High heart rate: >120 BPM
  - Low SpO₂: <90%
  - High temperature: >39°C
- Visual indicators for out-of-range values

---

## Setup Instructions

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Expo CLI (`npm install -g expo-cli`)
- iOS Simulator (Mac only) or Android Emulator

### Installation Steps

1. **Clone or extract the project**

   ```bash
   cd health-tracker
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npm start
   ```

4. **Run on specific platform**

   ```bash
   # iOS (requires Mac)
   npm run ios

   # Android
   npm run android

   # Web browser
   npm run web
   ```

### Login Credentials

The application uses hardcoded credentials for demonstration purposes:

- **Email**: `admin@example.com`
- **Password**: `123456`
- **Username**: Any non-empty string

---

## Architecture Overview

### Technology Stack

- **Framework**: React Native 0.81.5 with Expo (~54.0.33)
- **Language**: TypeScript 5.9.2
- **State Management**: Redux Toolkit 2.11.2
- **Navigation**: React Navigation (Native Stack Navigator)
- **Local Storage**: AsyncStorage
- **UI Components**: React Native core components

### Application Architecture

The application follows a **layered architecture** pattern with clear separation of concerns:

```
┌─────────────────────────────────────┐
│         Presentation Layer          │
│  (Screens & UI Components)          │
├─────────────────────────────────────┤
│         State Management            │
│  (Redux Store - Auth & Health)      │
├─────────────────────────────────────┤
│       Business Logic Layer          │
│  (Validators & Health Logic)        │
├─────────────────────────────────────┤
│         Service Layer               │
│  (AsyncStorage Persistence)         │
├─────────────────────────────────────┤
│         Navigation Layer            │
│  (React Navigation Config)          │
└─────────────────────────────────────┘
```

### State Management

The application uses **Redux Toolkit** with two primary slices:

1. **Auth Slice** (`authSlice.ts`)
   - Manages authentication state
   - Handles user login/logout
   - Persists user data to AsyncStorage

2. **Health Slice** (`healthSlice.ts`)
   - Manages health entries array
   - Handles adding new entries
   - Maintains loading state

**Data Flow**:

```
User Action → Dispatch Redux Action → Reducer Updates State →
Component Re-renders → AsyncStorage Persists Data
```

### Navigation Structure

The application implements **conditional navigation** based on authentication state:

**Unauthenticated Flow**:

```
Login Screen
```

**Authenticated Flow**:

```
Dashboard Screen
├── Add Entry Screen
├── History Screen
└── JSON API Screen
```

---

## Design Decisions

### 1. **State Management Choice: Redux Toolkit**

**Decision**: Use Redux Toolkit instead of Context API or other solutions.

**Rationale**:

- Provides predictable state updates with clear action/reducer pattern
- Redux DevTools integration for easier debugging
- Better performance for complex state updates
- Industry-standard solution with extensive community support
- Built-in async handling capabilities (though not currently used)

**Alternatives Considered**:

- Context API: Too verbose for this level of state complexity
- MobX: Less widespread adoption, steeper learning curve
- Zustand: Lighter but less feature-complete for production apps

### 2. **Local Storage: AsyncStorage**

**Decision**: Use AsyncStorage for data persistence instead of a database.

**Rationale**:

- Lightweight and sufficient for current data volume requirements
- Built-in with React Native ecosystem
- Simple key-value storage matches application needs
- No server infrastructure required

**Trade-offs**:

- Limited to storing serialized JSON
- No complex querying capabilities
- Not suitable for large datasets or relational data
- Platform storage limits apply

### 3. **Validation Architecture**

**Decision**: Implement validation in separate utility functions rather than inline or library-based validation.

**Rationale**:

- Reusability across components
- Easier to test in isolation
- Clear separation of concerns
- Medical thresholds can be easily adjusted in one place
- No external validation library dependencies

### 4. **TypeScript Integration**

**Decision**: Use TypeScript throughout the application.

**Rationale**:

- Compile-time type safety prevents runtime errors
- Better IDE autocomplete and developer experience
- Self-documenting code through type definitions
- Easier refactoring with confidence
- Industry best practice for production applications

### 5. **Navigation Pattern**

**Decision**: Use Stack Navigator with conditional rendering based on auth state.

**Rationale**:

- Simple authentication flow (logged in/out)
- Standard mobile app navigation pattern
- Easy to extend with drawer or tab navigation later
- Native feel on both iOS and Android

---

## Assumptions Made

### Business Logic Assumptions

1. **Single User Application**
   - Application designed for individual use
   - No multi-user or family account support
   - All data belongs to the logged-in user

### Technical Assumptions

2. **Network Connectivity**
   - App functions offline except for Mock API screen
   - No real-time data sync
   - JSON API example demonstrates capability but isn't core feature

3. **Date/Time Handling**
   - Device clock is accurate
   - ISO string format sufficient for date storage
   - Timezone handling not required (assumes single timezone usage)

### User Experience Assumptions

4. **Input Method**
   - Users will input numeric values correctly
   - Symptoms are limited to predefined list (no custom symptoms)
   - Users understand medical terminology (BPM, SpO₂, etc.)
   - Notes field is optional and free-form

5. **Error Handling**
   - Client-side validation is sufficient
   - Users will read and understand error messages
   - Alert modal is adequate for health warnings (no emergency call feature)

---

## Known Limitations

### Functional Limitations

1. **No Data Visualization**
   - No charts or graphs for trend analysis
   - Cannot view metric changes over time visually
   - **Impact**: Harder to identify patterns or trends

2. **Single User Only**
   - Cannot switch between multiple user profiles
   - No family or caregiver access
   - **Impact**: Limited to individual use cases

### Technical Limitations

3. **Performance Constraints**
   - No pagination on history screen
   - Entire entry array loads into memory
   - **Impact**: Potential slowdown with 1000+ entries
   - **Threshold**: Performance degrades with >500 entries
   - **Workaround**: Implement virtual scrolling or pagination
