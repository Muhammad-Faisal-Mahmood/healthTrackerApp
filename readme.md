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
- Asynchronous API prevents UI blocking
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

### 4. **Component Organization**

**Decision**: Minimal component extraction with most UI logic in screen components.

**Rationale**:

- Faster initial development
- Reduced prop-drilling for simple application
- Easier to understand for code reviewers
- Components can be extracted later if reuse patterns emerge

**Improvement Opportunity**: Extract reusable form inputs, symptom selectors, and alert modals as the application scales.

### 5. **TypeScript Integration**

**Decision**: Use TypeScript throughout the application.

**Rationale**:

- Compile-time type safety prevents runtime errors
- Better IDE autocomplete and developer experience
- Self-documenting code through type definitions
- Easier refactoring with confidence
- Industry best practice for production applications

### 6. **Navigation Pattern**

**Decision**: Use Stack Navigator with conditional rendering based on auth state.

**Rationale**:

- Simple authentication flow (logged in/out)
- Standard mobile app navigation pattern
- Easy to extend with drawer or tab navigation later
- Native feel on both iOS and Android

### 7. **Form State Management**

**Decision**: Use local component state (useState) for form data instead of Redux.

**Rationale**:

- Form data is transient (doesn't need global access)
- Avoids Redux boilerplate for temporary data
- Better performance (no unnecessary global state updates)
- Simpler to clear/reset forms

---

## Assumptions Made

### Business Logic Assumptions

1. **Health Metric Ranges**
   - Heart Rate: 40-200 BPM (based on extreme but physiologically possible values)
   - SpO₂: 70-100% (70% allows for critical but valid readings)
   - Temperature: 34-42°C (covers hypothermia to severe fever range)
   - Blood Pressure: Any positive systolic/diastolic values accepted

2. **Abnormal Thresholds**
   - High heart rate: >120 BPM (above typical resting range)
   - Low SpO₂: <90% (medical intervention typically recommended)
   - High temperature: >39°C (moderate fever threshold)
   - Note: These are simplified thresholds; real medical assessment requires context

3. **Single User Application**
   - Application designed for individual use
   - No multi-user or family account support
   - All data belongs to the logged-in user

### Technical Assumptions

4. **Authentication Model**
   - Mock authentication is sufficient for demonstration
   - No backend API required
   - Session persists until explicit logout
   - Credentials stored in plain text (acceptable for prototype only)

5. **Data Persistence**
   - AsyncStorage capacity is sufficient for expected data volume
   - Data loss from app uninstall is acceptable
   - No cloud backup or sync required
   - Single device usage (no cross-device sync)

6. **Network Connectivity**
   - App functions offline except for Mock API screen
   - No real-time data sync
   - JSON API example demonstrates capability but isn't core feature

7. **Date/Time Handling**
   - Device clock is accurate
   - ISO string format sufficient for date storage
   - Timezone handling not required (assumes single timezone usage)

### User Experience Assumptions

8. **Input Method**
   - Users will input numeric values correctly
   - Symptoms are limited to predefined list (no custom symptoms)
   - Users understand medical terminology (BPM, SpO₂, etc.)
   - Notes field is optional and free-form

9. **Error Handling**
   - Client-side validation is sufficient
   - Users will read and understand error messages
   - Alert modal is adequate for health warnings (no emergency call feature)

---

## Known Limitations

### Functional Limitations

1. **No Data Backup or Export**
   - Data only exists locally on device
   - No export to CSV, PDF, or sharing capabilities
   - Uninstalling app results in permanent data loss
   - **Impact**: Users cannot preserve historical data or share with healthcare providers
   - **Workaround**: Manual data entry into external systems if needed

2. **Limited Health Metrics**
   - Only tracks 5 core metrics (HR, BP, SpO₂, Temp, Symptoms)
   - No support for: weight, BMI, medication tracking, sleep data, exercise logs
   - **Impact**: Not comprehensive enough for complete health monitoring
   - **Future Enhancement**: Modular metric system to add custom measurements

3. **No Data Visualization**
   - No charts or graphs for trend analysis
   - Cannot view metric changes over time visually
   - **Impact**: Harder to identify patterns or trends
   - **Future Enhancement**: Integration with charting library (e.g., react-native-chart-kit)

4. **No Reminder System**
   - No scheduled notifications for data entry
   - Users must remember to log manually
   - **Impact**: Risk of inconsistent or missed entries
   - **Future Enhancement**: Push notification integration

5. **Single User Only**
   - Cannot switch between multiple user profiles
   - No family or caregiver access
   - **Impact**: Limited to individual use cases
   - **Future Enhancement**: Multi-user support with profile switching

### Technical Limitations

6. **Mock Authentication**
   - Hardcoded credentials (security risk if deployed)
   - No password recovery mechanism
   - No token-based authentication
   - **Impact**: Not suitable for production deployment
   - **Migration Path**: Implement OAuth2/JWT with backend service

7. **No Offline-First Architecture**
   - While data persists locally, there's no conflict resolution
   - No eventual consistency mechanisms if backend is added later
   - **Impact**: Difficult to retrofit cloud sync without refactoring
   - **Future Enhancement**: Implement offline-first patterns (e.g., Redux Offline)

8. **Performance Constraints**
   - No pagination on history screen
   - Entire entry array loads into memory
   - **Impact**: Potential slowdown with 1000+ entries
   - **Threshold**: Performance degrades with >500 entries
   - **Workaround**: Implement virtual scrolling or pagination
