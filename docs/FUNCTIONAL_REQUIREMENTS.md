# 🎯 Smart Aquaculture Frontend - Functional Requirements & Logical Flow

## Executive Summary

**Smart Aquaculture Frontend** is a real-time monitoring dashboard for intelligent aquaculture systems. It enables operators to monitor IoT sensors, visualize telemetry data through interactive charts, and remotely control aquaculture devices connected to a FastAPI backend.

---

## 📋 Functional Requirements

### 1. User Authentication System

#### FR-1.1: User Login
- **Description**: Users must be able to authenticate using credentials
- **Input**: Username and password
- **Output**: Session token and redirect to dashboard
- **Validation**: 
  - Username and password must match stored credentials
  - Feedback on authentication failure
- **Storage**: Session persisted in localStorage as `isAuthenticated`

#### FR-1.2: User Registration
- **Description**: New users can create accounts
- **Input**: Full name, username, password, password confirmation
- **Validation**:
  - All fields required
  - Passwords must match
  - Username must be unique
  - Prevents duplicate registrations
- **Output**: Success notification or error message
- **Storage**: New user saved to `app_users` in localStorage

#### FR-1.3: Session Management
- **Description**: System must manage active sessions
- **Logout**: Clear authentication flag and redirect to login
- **Session Persistence**: Maintain session across page refreshes
- **Route Protection**: Redirect unauthenticated users to login page

#### FR-1.4: Default Admin User
- **Description**: System creates default admin credentials on first launch
- **Default Credentials**: 
  - Username: `admin`
  - Password: `1234`
- **Purpose**: Allow initial system access

---

### 2. Device Monitoring & Real-Time Dashboard

#### FR-2.1: Device List Display
- **Description**: Show all available IoT devices connected to the system
- **Display Fields**: Device ID, connection status, last update timestamp
- **Functionality**: Users can select a device to monitor
- **Refresh**: Auto-update device list on dashboard load

#### FR-2.2: Real-Time Telemetry Data
- **Description**: Continuously monitor sensor measurements
- **Sensor Parameters**:
  - **pH Level**: Water acidity (0-14 scale)
  - **Temperature**: Water temperature in Celsius (°C)
  - **Humidity**: Relative humidity percentage (%)
  - **Turbidity**: Water clarity measurement
  - **State**: Device operational status (ON/OFF)
- **Update Frequency**: Poll every 30 seconds
- **Display**: Current readings shown in dashboard cards

#### FR-2.3: Time-Range Filtering
- **Description**: Filter historical data by time periods
- **Options**: Last 1hr, 6hrs, 12hrs, 24hrs, custom range
- **Default**: 60 minutes
- **Behavior**: Reload telemetry data when filter changes
- **API Integration**: Send `minutes` parameter to backend

#### FR-2.4: Interactive Data Visualization
- **Description**: Display sensor data in interactive charts
- **Chart Types**:
  - Line charts for trends (temperature, pH over time)
  - Bar charts for comparative data
  - Real-time updating graphs
- **Technology**: ECharts with ngx-echarts integration
- **Interaction**: Hover tooltips, zoom, pan capabilities

---

### 3. Device Control & Configuration

#### FR-3.1: Device State Control
- **Description**: Enable/disable devices remotely
- **Actions**: Toggle device ON/OFF state
- **Feedback**: Command confirmation and status update
- **Endpoint**: POST `/devices/{device_id}/commands/set-state`

#### FR-3.2: Measurement Interval Configuration
- **Description**: Adjust how frequently sensors collect measurements
- **Input**: Interval in seconds (e.g., 30, 60, 300)
- **Default**: 30 seconds
- **Endpoint**: POST `/devices/{device_id}/commands/set-interval`
- **UI**: Settings modal form with validation

#### FR-3.3: Settings Modal
- **Description**: Modal dialog for device configuration
- **Fields**:
  - Device selection dropdown
  - State toggle (ON/OFF)
  - Measurement interval input
- **Actions**: Save settings, close modal
- **Feedback**: Success/error notifications

#### FR-3.4: Alert Thresholds
- **Description**: Define acceptable parameter ranges
- **Configurable Thresholds**:
  - Temperature: Min 20°C, Max 30°C
  - pH: Min 6.5, Max 8.5
  - Humidity: Max 80%
  - Turbidity: Max 10
- **Visual Feedback**: Highlight out-of-range values

---

### 4. Data Management & Performance

#### FR-4.1: Pagination Support
- **Description**: Handle large datasets efficiently
- **Implementation**: Continuation tokens for paginated responses
- **Behavior**: Load data in chunks to improve performance

#### FR-4.2: Global Measurements Endpoint
- **Description**: Retrieve all measurements from all devices
- **Use Case**: System overview and analytics
- **Response**: Array of telemetry records with metadata

#### FR-4.3: Device-Specific Measurements
- **Description**: Fetch measurements for individual devices
- **Parameters**:
  - `device_id`: Specific device to query
  - `minutes`: Time window for historical data (optional)
- **Response**: Telemetry data array for selected device

---

### 5. User Interface & UX

#### FR-5.1: Responsive Design
- **Description**: Application adapts to different screen sizes
- **Breakpoints**: Mobile, tablet, desktop
- **Framework**: Tailwind CSS for responsive utilities
- **Behavior**: Layout adjusts, navigation adapts, charts remain interactive

#### FR-5.2: Navigation
- **Primary Routes**:
  - `/`: Root redirect to login
  - `/login`: Authentication page
  - `/dashboard`: Main monitoring dashboard (protected)
- **Navigation Flow**: Clear progression from login to dashboard
- **Logout Option**: Accessible from dashboard header

#### FR-5.3: Error Handling & User Feedback
- **Failed Login**: Alert on incorrect credentials
- **Registration Errors**: 
  - Duplicate username notification
  - Password mismatch warning
  - Missing field validation
- **API Errors**: Graceful fallback on connection failures
- **Empty States**: Show appropriate messages when no devices available

---

## 🔄 Logical Flow Diagrams

### Authentication Flow

```
┌─────────────────────────────────────────────────┐
│         Application Start (http://4200/)        │
└──────────────────┬──────────────────────────────┘
                   │
                   ▼
          ┌─────────────────────┐
          │ Check localStorage  │
          │ for 'isAuthenticated'
          └────────┬────────────┘
                   │
        ┌──────────┴──────────┐
        │                     │
        ▼                     ▼
   ✅ AUTHENTICATED      ❌ NOT AUTHENTICATED
        │                     │
        └──────────┬──────────┘
                   │
        ┌──────────┴──────────────┐
        │                         │
        ▼                         ▼
    DASHBOARD                LOGIN PAGE
    (Protected)            (Public)
        │                      │
        │                ┌─────┴─────┐
        │                │           │
        │            ✅ LOGIN   📝 REGISTER
        │                │           │
        │                └─────┬─────┘
        │                      │
        │              Set isAuthenticated
        │              localStorage = 'true'
        │                      │
        │                      └────────→ DASHBOARD
        │                                     │
        └─────────────────────────────────────┘
                      │
                      ▼
            ┌──────────────────────┐
            │ Fetch Devices List   │
            │ Poll every 30 seconds│
            └──────────────────────┘
```

### Data Fetching & Display Flow

```
┌──────────────────────────────────┐
│     Dashboard Component Loads     │
│         (ngOnInit)                │
└──────────────┬───────────────────┘
               │
               ▼
        ┌─────────────────────┐
        │ Call sensorService  │
        │  .getDevices()      │
        └────────┬────────────┘
                 │
                 ▼
          ┌────────────────┐
          │ Backend API    │
          │ GET /devices   │
          └────────┬───────┘
                   │
                   ▼
          ┌──────────────────┐
          │ Populate device  │
          │ list dropdown    │
          └────────┬─────────┘
                   │
    ┌──────────────┴──────────────┐
    │ Select first device or      │
    │ use previously selected     │
    └──────────────┬──────────────┘
                   │
                   ▼
        ┌──────────────────────┐
        │ Call cargarTelemetria()
        │                      │
        │ Fetch measurements   │
        │ for selected device  │
        └─────────┬────────────┘
                  │
                  ▼
        ┌──────────────────────────┐
        │ SensorService            │
        │ .getDeviceMeasurements() │
        │ (deviceId, minutes)      │
        └─────────┬────────────────┘
                  │
                  ▼
        ┌──────────────────────────┐
        │ Backend API              │
        │ GET /devices/{id}/       │
        │ measurements?minutes={X} │
        └─────────┬────────────────┘
                  │
                  ▼
        ┌──────────────────────────┐
        │ Update datosActuales     │
        │ with telemetry array     │
        └─────────┬────────────────┘
                  │
                  ▼
        ┌──────────────────────────┐
        │ Render charts with data  │
        │ Display sensor values    │
        └─────────┬────────────────┘
                  │
                  ▼
        ┌──────────────────────────┐
        │ Start polling interval   │
        │ every 30 seconds         │
        └──────────────────────────┘
                  │
                  └─→ Repeat every 30s
```

### Device Control Flow

```
┌─────────────────────────────┐
│  User Opens Settings Modal  │
│  (Clicks Settings Button)   │
└──────────────┬──────────────┘
               │
               ▼
        ┌────────────────────┐
        │ SettingsModal      │
        │ Component appears  │
        └────────┬───────────┘
                 │
                 ▼
        ┌─────────────────────────┐
        │ User selects:           │
        │ - Device (dropdown)     │
        │ - State (ON/OFF)        │
        │ - Interval (seconds)    │
        └────────┬────────────────┘
                 │
                 ▼
        ┌─────────────────────────┐
        │ User clicks "Save"      │
        └────────┬────────────────┘
                 │
        ┌────────┴────────┐
        │                 │
        ▼                 ▼
    SET STATE          SET INTERVAL
    POST /devices/     POST /devices/
    {id}/commands/     {id}/commands/
    set-state          set-interval
        │                 │
        └────────┬────────┘
                 │
                 ▼
        ┌──────────────────────┐
        │ Backend processes    │
        │ commands             │
        └────────┬─────────────┘
                 │
                 ▼
        ┌──────────────────────┐
        │ Show success/error   │
        │ notification         │
        └────────┬─────────────┘
                 │
                 ▼
        ┌──────────────────────┐
        │ Close modal or       │
        │ reload data          │
        └──────────────────────┘
```

### Time Range Filter Flow

```
┌──────────────────────────────┐
│ User Changes Time Filter     │
│ (1h, 6h, 12h, 24h, custom)  │
└──────────────┬───────────────┘
               │
               ▼
    ┌──────────────────────┐
    │ Update minutosFiltro │
    │ variable             │
    └────────┬─────────────┘
             │
             ▼
    ┌──────────────────────┐
    │ Call cargarTelemetria()
    │ with new minutes     │
    │ parameter            │
    └────────┬─────────────┘
             │
             ▼
    ┌──────────────────────┐
    │ Clear current chart  │
    │ (datosActuales=null) │
    └────────┬─────────────┘
             │
             ▼
    ┌────────────────────────────┐
    │ getDeviceMeasurements()    │
    │ with new time range        │
    └────────┬───────────────────┘
             │
             ▼
    ┌────────────────────────────┐
    │ Backend returns filtered   │
    │ data for time window       │
    └────────┬───────────────────┘
             │
             ▼
    ┌────────────────────────────┐
    │ Re-render charts with      │
    │ new data range             │
    └────────────────────────────┘
```

---

## 🔐 Access Control & Security Flow

```
┌─────────────────────────────────────┐
│ User Navigates to /dashboard        │
└─────────────────┬───────────────────┘
                  │
                  ▼
         ┌────────────────────┐
         │ authGuard triggered│
         └────────┬───────────┘
                  │
                  ▼
         ┌────────────────────────┐
         │ Check isLoggedIn()     │
         │ isAuthenticated token? │
         └────────┬───────────────┘
                  │
        ┌─────────┴─────────┐
        │                   │
        ▼                   ▼
    ✅ VALID           ❌ INVALID
    ALLOW ACCESS       DENY ACCESS
        │                   │
        │                   ▼
        │          ┌─────────────────┐
        │          │ Redirect to     │
        │          │ /login          │
        │          └─────────────────┘
        │
        ▼
    DASHBOARD
    LOADS
```

---

## 📊 Data Model & Relationships

### Core Entities

#### User Entity
```
User
├── usuario (username) - String, unique
├── contrasena (password) - String (hashed in production)
├── nombre (full name) - String
└── created_at - Timestamp
```

#### Device Entity
```
Device
├── device_id - String, unique
├── connection_state - Enum (CONNECTED, DISCONNECTED)
├── last_update - Timestamp
└── measurements[] - Reference to TelemetryData
```

#### Telemetry Data Entity
```
TelemetryData
├── device_id - String (FK to Device)
├── timestamp - ISO 8601 DateTime
├── ph - Float (0-14)
├── temperature - Float (°C)
├── humidity - Float (%)
├── turbidity - Float
├── state - Enum (ON, OFF)
└── id - UUID (primary key)
```

---

## 🎬 Use Case Scenarios

### Scenario 1: New User Registration & Login
1. User accesses application at `http://localhost:4200`
2. Redirected to `/login` page
3. Clicks "Register" to create account
4. Enters: Full Name, Username, Password, Password Confirmation
5. Clicks "Create Account"
6. Validation checks pass, user created
7. Returns to login form
8. User logs in with new credentials
9. Session flag set to `true` in localStorage
10. Redirected to `/dashboard`

### Scenario 2: Real-Time Monitoring
1. Operator opens dashboard
2. Device list auto-loads from backend
3. First device selected automatically
4. Telemetry data fetched and charts rendered
5. User can observe:
   - Current sensor readings
   - Historical trends in charts
   - Device status
6. System polls every 30 seconds for new data
7. Charts update automatically without page refresh
8. User can switch between devices to compare data

### Scenario 3: Device Configuration
1. Operator clicks "Settings" button
2. Settings modal opens
3. Selects device from dropdown
4. Adjusts measurement interval (e.g., from 30s to 60s)
5. Toggles device state to OFF
6. Clicks "Save"
7. Commands sent to backend:
   - `POST /devices/{id}/commands/set-state` with state=OFF
   - `POST /devices/{id}/commands/set-interval` with seconds=60
8. Success notification displayed
9. Dashboard refreshes to show new interval
10. Device stops taking measurements as frequently

### Scenario 4: Historical Data Analysis
1. User is viewing last 60 minutes of data
2. Wants to analyze longer trend
3. Clicks time filter dropdown
4. Selects "Last 24 Hours"
5. Charts reload with data from past 24 hours
6. Can observe patterns and anomalies
7. Can adjust filter multiple times to zoom in/out
8. Charts maintain responsiveness and interactivity

---

## 🚨 Error Scenarios & Handling

### Error: Invalid Login Credentials
- **Trigger**: User enters wrong username/password
- **System Response**: 
  - Alert displayed: "Invalid username or password"
  - User remains on login page
  - Input fields cleared (optional)
  - User can retry

### Error: Duplicate Username Registration
- **Trigger**: User tries to register with existing username
- **System Response**:
  - Alert: "That username is already in use"
  - User remains on registration form
  - Can try different username

### Error: API Connection Failure
- **Trigger**: Backend server unavailable
- **System Response**:
  - Error notification on dashboard
  - Charts don't update
  - Polling continues (with exponential backoff recommended)
  - Operator can try refreshing or check connection

### Error: Session Timeout
- **Trigger**: User inactive for extended period
- **System Response**:
  - Redirect to login page
  - "Session expired" message
  - User must re-authenticate

---

## 📈 Performance & Scalability Considerations

### Current Limitations
- Polling every 30 seconds may create API overhead
- Real-time data limited by polling frequency
- localStorage has ~5-10MB limit (not suitable for large datasets)

### Optimization Opportunities
- **WebSockets**: Replace polling with real-time push
- **Data Caching**: Implement service layer caching
- **Compression**: Enable gzip for API responses
- **Lazy Loading**: Load only visible data on charts
- **Virtual Scrolling**: For device lists with many items
- **Service Workers**: Enable offline mode and PWA features

---

## 🎯 Success Criteria

✅ Users can authenticate and access dashboard
✅ Real-time sensor data displays correctly
✅ Charts update without manual refresh
✅ Device control commands execute successfully
✅ Time filters work and reload data appropriately
✅ Application remains responsive with data updates
✅ No console errors or warnings
✅ All routes properly guarded
✅ Logout clears session properly
✅ Mobile responsive layout functions correctly

---

**Document Version**: 1.0
**Last Updated**: May 2026
**Status**: Active Development
