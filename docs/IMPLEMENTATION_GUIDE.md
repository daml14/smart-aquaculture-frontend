# ⚙️ Smart Aquaculture Frontend - Implementation Guide

## Project Overview

**Project Name**: Smart Aquaculture Frontend
**Version**: 19.2.8 (Angular CLI)
**Node.js Requirement**: v18+
**Package Manager**: npm / yarn
**Status**: Active Development

---

## 📁 Complete Project Structure

```
smart-aquaculture-frontend/
│
├── 📄 package.json                    # Project dependencies & npm scripts
├── 📄 angular.json                    # Angular CLI configuration
├── 📄 tsconfig.json                   # TypeScript root configuration
├── 📄 tsconfig.app.json               # TypeScript app-specific config
├── 📄 tsconfig.spec.json              # TypeScript test configuration
├── 📄 tailwind.config.js              # Tailwind CSS configuration
├── 📄 README.md                       # Standard Angular README
│
├── 📂 public/                         # Static assets (favicons, images)
│   └── (favicon.ico, etc.)
│
├── 📂 src/                            # Application source code
│   │
│   ├── 📄 main.ts                     # Application entry point
│   │   └── Bootstraps: platformBrowserDynamic().bootstrapModule(AppComponent)
│   │
│   ├── 📄 index.html                  # HTML shell
│   │   └── Contains: <app-root></app-root>
│   │
│   ├── 📄 styles.css                  # Global styles & Tailwind imports
│   │
│   └── 📂 app/                        # Main application module
│       │
│       ├── 📄 app.component.ts        # Root component class
│       ├── 📄 app.component.html      # Root component template
│       ├── 📄 app.component.css       # Root component styles
│       ├── 📄 app.component.spec.ts   # Root component unit tests
│       │
│       ├── 📄 app.config.ts           # Application provider configuration
│       │   └── Contains: appConfig with all providers
│       │       - provideZoneChangeDetection()
│       │       - provideRouter(routes)
│       │       - provideHttpClient()
│       │       - NgxEchartsModule.forRoot()
│       │
│       ├── 📄 app.routes.ts           # Route definitions
│       │   └── Routes:
│       │       - '' → redirect to 'login'
│       │       - 'login' → LoginComponent (public)
│       │       - 'dashboard' → DashboardComponent (guarded by authGuard)
│       │       - '**' → redirect to 'login'
│       │
│       ├── 📂 core/                   # Core application logic & services
│       │   │
│       │   ├── 📂 guards/
│       │   │   └── 📄 auth.guard.ts   # Route protection guard
│       │   │       └── canActivateFn: (route, state) => boolean | UrlTree
│       │   │
│       │   ├── 📂 models/
│       │   │   └── 📄 sensor.model.ts # TypeScript interfaces
│       │   │       └── Interfaces:
│       │   │           - TelemetryData
│       │   │           - MeasurementsResponse
│       │   │           - DeviceInfo
│       │   │
│       │   └── 📂 services/
│       │       ├── 📄 auth.service.ts
│       │       │   └── Methods:
│       │       │       - login(usuario, contrasena): boolean
│       │       │       - register(nombre, usuario, contrasena): boolean
│       │       │       - logout(): void
│       │       │       - isLoggedIn(): boolean
│       │       │
│       │       ├── 📄 auth.service.spec.ts # Unit tests
│       │       │
│       │       ├── 📄 sensor.service.ts
│       │       │   └── Methods:
│       │       │       - getGlobalMeasurements(): Observable<MeasurementsResponse>
│       │       │       - getDevices(): Observable<any[]>
│       │       │       - getDeviceMeasurements(deviceId, minutes?): Observable<any>
│       │       │       - setDeviceState(deviceId, state): Observable<any>
│       │       │       - setDeviceInterval(deviceId, seconds): Observable<any>
│       │       │
│       │       └── 📄 sensor.service.spec.ts # Unit tests
│       │
│       └── 📂 pages/                  # Page components (routable)
│           │
│           ├── 📂 login/              # Authentication page
│           │   ├── 📄 login.component.ts
│           │   │   └── State:
│           │   │       - isLoginMode: boolean = true
│           │   │
│           │   ├── 📄 login.component.html
│           │   ├── 📄 login.component.css
│           │   └── 📄 login.component.spec.ts
│           │
│           └── 📂 dashboard/          # Main monitoring page
│               ├── 📄 dashboard.component.ts
│               │   └── Responsibilities:
│               │       - Manage device selection
│               │       - Fetch & display telemetry
│               │       - Render interactive charts
│               │       - Handle polling (30s interval)
│               │       - Device control
│               │
│               ├── 📄 dashboard.component.html
│               ├── 📄 dashboard.component.css
│               ├── 📄 dashboard.component.spec.ts
│               │
│               └── 📂 settings-modal/
│                   └── 📄 settings-modal.component.ts
│                       └── Displays modal for device configuration
```

---

## 🔧 Technology Stack

### Core Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| `@angular/core` | ^19.2.0 | Angular framework core |
| `@angular/common` | ^19.2.0 | Angular utilities (CommonModule, etc.) |
| `@angular/forms` | ^19.2.0 | Form handling (reactive & template-driven) |
| `@angular/router` | ^19.2.0 | Client-side routing |
| `@angular/platform-browser-dynamic` | ^19.2.0 | Browser-specific bootstrapping |
| `@angular/platform-browser` | ^19.2.0 | DOM utilities |
| `echarts` | ^6.0.0 | Charting library |
| `ngx-echarts` | ^19.0.0 | Angular wrapper for ECharts |
| `rxjs` | ~7.8.0 | Reactive Extensions for JavaScript |
| `tslib` | ^2.3.0 | TypeScript helpers |
| `zone.js` | ~0.15.0 | Angular zone management |

### Development Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| `@angular/cli` | ^19.2.8 | Angular command-line interface |
| `@angular-devkit/build-angular` | ^19.2.8 | Build tooling |
| `@angular/compiler-cli` | ^19.2.0 | Ahead-of-time compiler |
| `typescript` | ~5.7.2 | TypeScript compiler |
| `tailwindcss` | ^3.4.19 | Utility-first CSS framework |
| `postcss` | ^8.5.14 | CSS post-processor |
| `autoprefixer` | ^10.5.0 | PostCSS plugin for vendor prefixes |
| `karma` | ~6.4.0 | Test runner |
| `jasmine-core` | ~5.6.0 | Testing framework |
| `karma-jasmine` | ~5.1.0 | Karma adapter for Jasmine |
| `karma-chrome-launcher` | ~3.2.0 | Chrome launcher for Karma |
| `karma-jasmine-html-reporter` | ~2.1.0 | HTML reporter for tests |
| `karma-coverage` | ~2.2.0 | Code coverage reporter |
| `@types/jasmine` | ~5.1.0 | TypeScript types for Jasmine |

---

## 🔌 API Integration

### Base Configuration

```typescript
// Location: src/app/core/services/sensor.service.ts

// Base URL for all API calls
private apiUrl = 'http://localhost:8000/api/v1';

// Authentication token (Bearer)
private token = 'rroewuiygifdsyvcxuf7si7rwe12989437yre98u9438579932uehidwsdiu';

// Request headers with authorization
private getHeaders() {
  return new HttpHeaders({
    'Authorization': `Bearer ${this.token}`
  });
}
```

### Endpoints Reference

#### GET /api/v1/measurements
- **Purpose**: Retrieve all measurements from all devices
- **Response Type**: `MeasurementsResponse`
- **Used By**: Global dashboard overview
- **Response Structure**:
```json
{
  "items": [
    {
      "device_id": "device_001",
      "timestamp": "2026-05-07T14:30:00Z",
      "ph": 7.2,
      "temperature": 25.5,
      "humidity": 65.3,
      "turbidity": 2.1,
      "state": "ON"
    }
  ],
  "limit": 100,
  "continuation_token": null
}
```

#### GET /api/v1/devices
- **Purpose**: Fetch list of all connected devices
- **Response Type**: `Array<DeviceInfo>`
- **Parameters**: None
- **Response Structure**:
```json
[
  {
    "device_id": "device_001",
    "connection_state": "CONNECTED"
  },
  {
    "device_id": "device_002",
    "connection_state": "CONNECTED"
  }
]
```

#### GET /api/v1/devices/{device_id}/measurements
- **Purpose**: Get measurements for specific device
- **Parameters**:
  - `device_id` (path): Unique device identifier
  - `minutes` (query, optional): Time window (default all history)
- **Example**: `GET /api/v1/devices/device_001/measurements?minutes=60`
- **Response Type**: Array of `TelemetryData`

#### POST /api/v1/devices/{device_id}/commands/set-state
- **Purpose**: Change device operational state
- **Parameters**:
  - `device_id` (path): Target device
  - `state` (body): "ON" or "OFF"
- **Request Body**:
```json
{
  "state": "OFF"
}
```
- **Response**: Confirmation and new device state

#### POST /api/v1/devices/{device_id}/commands/set-interval
- **Purpose**: Adjust measurement frequency
- **Parameters**:
  - `device_id` (path): Target device
  - `seconds` (body): Interval in seconds
- **Request Body**:
```json
{
  "seconds": 60
}
```
- **Response**: Confirmation and new interval

---

## 🏗️ Service Architecture

### Authentication Service (`auth.service.ts`)

**Scope**: Singleton (`providedIn: 'root'`)

**Constructor Behavior**:
```typescript
constructor() {
  if (!localStorage.getItem(this.usersKey)) {
    const defaultUsers = [
      { usuario: 'admin', contrasena: '1234', nombre: 'Administrador' }
    ];
    localStorage.setItem(this.usersKey, JSON.stringify(defaultUsers));
  }
}
```

**Storage Key**: `app_users` - JSON array of user objects

**Session Management**:
- Flag: `isAuthenticated` (localStorage)
- Value: `'true'` when logged in, removed on logout

**Method Implementation Details**:

```typescript
login(usuario: string, contrasena: string): boolean
// 1. Retrieve all users from localStorage
// 2. Find user matching username AND password
// 3. If found: set isAuthenticated=true, return true
// 4. If not found: return false

register(nombre: string, usuario: string, contrasena: string): boolean
// 1. Check if username already exists
// 2. If exists: return false
// 3. If unique: add new user object, save to localStorage
// 4. Return true

logout(): void
// 1. Remove 'isAuthenticated' from localStorage

isLoggedIn(): boolean
// 1. Check if localStorage.isAuthenticated === 'true'
// 2. Return boolean result
```

### Sensor Service (`sensor.service.ts`)

**Scope**: Singleton (`providedIn: 'root'`)

**HTTP Client**: Injected as `private http: HttpClient`

**Method Details**:

```typescript
getGlobalMeasurements(): Observable<MeasurementsResponse>
// GET /api/v1/measurements
// Headers: Authorization Bearer token
// Returns: Observable that emits MeasurementsResponse

getDevices(): Observable<any[]>
// GET /api/v1/devices
// Headers: Authorization Bearer token
// Returns: Observable that emits array of devices

getDeviceMeasurements(deviceId: string, minutes?: number): Observable<any>
// GET /api/v1/devices/{deviceId}/measurements?minutes={X}
// Headers: Authorization Bearer token
// Parameters: deviceId (required), minutes (optional)
// Returns: Observable of device telemetry data

setDeviceState(deviceId: string, state: string): Observable<any>
// POST /api/v1/devices/{deviceId}/commands/set-state
// Headers: Authorization Bearer token
// Body: { state: "ON" | "OFF" }
// Returns: Observable of response

setDeviceInterval(deviceId: string, seconds: number): Observable<any>
// POST /api/v1/devices/{deviceId}/commands/set-interval
// Headers: Authorization Bearer token
// Body: { seconds: number }
// Returns: Observable of response
```

---

## 📦 Component Architecture

### App Component (Root)
- **File**: `src/app/app.component.ts`
- **Template**: `<router-outlet></router-outlet>`
- **Purpose**: Router placeholder for page components
- **Standalone**: Yes

### Login Component
- **File**: `src/app/pages/login/login.component.ts`
- **Standalone**: Yes
- **Imports**: `FormsModule`, `CommonModule`
- **State Variables**:
  - `isLoginMode: boolean` - Toggle between login/register forms
- **Event Handlers**:
  - `onLogin(usuario, contrasena)` - Process login submission
  - `onRegister(nombre, usuario, contrasena, confirmar)` - Process registration
  - `toggleMode()` - Switch between login and register views
- **Validation Logic**:
  - Login: Check if credentials valid via AuthService
  - Register: Ensure no empty fields, passwords match, username unique

### Dashboard Component
- **File**: `src/app/pages/dashboard/dashboard.component.ts`
- **Standalone**: Yes
- **Imports**: `CommonModule`, `FormsModule`, `NgxEchartsDirective`, `SettingsModalComponent`

**State Variables**:
```typescript
datosActuales: any;                    // Current device telemetry
dispositivos: any[] = [];              // Available devices list
dispositivoSeleccionado = '';          // Selected device ID
opcionesGrafica: any;                  // ECharts configuration
enviandoComando = false;               // Command submission flag
minutosFiltro: number = 60;            // Time range filter
intervaloSegundos: number = 30;        // Measurement interval
mostrarAjustes = false;                // Settings modal visibility

limites = {                            // Alert thresholds
  tempMax: 30,
  tempMin: 20,
  phMax: 8.5,
  phMin: 6.5,
  humMax: 80,
  turbMax: 10
}

private refreshSubscription?: Subscription;  // Polling subscription
```

**Lifecycle Hooks**:

```typescript
ngOnInit(): void {
  // 1. Fetch device list from backend
  // 2. Select first device if available
  // 3. Load telemetry for selected device
  // 4. Start 30-second polling interval
}

ngOnDestroy(): void {
  // Unsubscribe from polling to prevent memory leaks
}
```

**Key Methods**:

```typescript
cargarTelemetria(): void
// 1. Fetch device measurements with minutosFiltro
// 2. Update datosActuales with response
// 3. Generate chart configuration
// 4. Update chart display

cambiarDispositivo(event): void
// 1. Update dispositivoSeleccionado
// 2. Clear datosActuales
// 3. Call cargarTelemetria() with new device

cambiarFiltroTiempo(): void
// 1. Clear datosActuales
// 2. Call cargarTelemetria() with new time range

cerrarSesion(): void
// 1. Remove authentication token
// 2. Navigate to /login
```

### Settings Modal Component
- **File**: `src/app/pages/dashboard/settings-modal/settings-modal.component.ts`
- **Standalone**: Yes
- **Purpose**: Modal for device configuration
- **Functionality**:
  - Display device selector
  - Toggle device state (ON/OFF)
  - Input for measurement interval
  - Save configuration to device via API

---

## 🛡️ Route Guards

### Authentication Guard (`auth.guard.ts`)

**Type**: Function-based guard `canActivateFn`

**Implementation**:
```typescript
export const authGuard: CanActivateFn = (route, state) => {
  // 1. Inject AuthService
  // 2. Check isLoggedIn() method
  // 3. If logged in: return true (allow access)
  // 4. If not logged in: return redirect to '/login'
}
```

**Applied To**:
- Route: `/dashboard`
- Redirects unauthorized users to login page

---

## 🎨 Styling Configuration

### Tailwind CSS Setup

**Configuration File**: `tailwind.config.js`

```javascript
module.exports = {
  content: [
    "./src/**/*.{html,ts}",  // Scan templates and component classes
  ],
  theme: {
    extend: {}  // Custom theme extensions
  },
  plugins: []
}
```

**Global Styles Import**: `src/styles.css`

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

**Component Styling**:
- BEM methodology recommended
- Component-scoped CSS in `.component.css` files
- Utility classes from Tailwind for responsive design

---

## 📊 Data Interfaces

### TelemetryData Interface
```typescript
export interface TelemetryData {
  device_id: string;      // IoT device identifier
  timestamp: string;      // ISO 8601 datetime string
  ph: number;             // Acidity level (0-14)
  temperature: number;    // Celsius
  humidity: number;       // Percentage (0-100)
  turbidity: number;      // Clarity measurement
  state: string;          // Device state: "ON" | "OFF"
}
```

### MeasurementsResponse Interface
```typescript
export interface MeasurementsResponse {
  items: TelemetryData[];      // Array of measurements
  limit: number;              // Maximum records returned
  continuation_token: string | null;  // Pagination token
}
```

### DeviceInfo Interface
```typescript
export interface DeviceInfo {
  device_id: string;         // Unique device ID
  connection_state: string;  // "CONNECTED" | "DISCONNECTED"
}
```

---

## ⚙️ npm Scripts & Build Commands

### Development Scripts

```bash
# Start development server
npm start
# Equivalent: ng serve
# Output: http://localhost:4200/

# Build for production
npm run build
# Output: dist/smart-aquaculture-frontend/

# Watch for changes during development
npm run watch
# Equivalent: ng build --watch --configuration development

# Run unit tests
npm test
# Runner: Karma
# Framework: Jasmine
# Browser: Chrome
```

### Development Server Configuration

**Port**: 4200 (default)
**Live Reload**: Enabled (auto-refresh on file changes)
**Host**: localhost

### Production Build Configuration

**Output Directory**: `dist/smart-aquaculture-frontend/`

**Bundle Size Limits**:
- Initial bundle: Max 500KB warning, 1MB error
- Component styles: Max 4KB warning, 8KB error
- All output hashing enabled

---

## 🔄 Data Flow & Polling Strategy

### Initial Load Sequence

1. **Application Start**
   - `main.ts` bootstraps `AppComponent`
   - Router loads based on current URL

2. **Login/Authentication Check**
   - `authGuard` checks `isLoggedIn()`
   - If authenticated: proceed to dashboard
   - If not authenticated: redirect to `/login`

3. **Dashboard Initialization**
   - `ngOnInit()` executes
   - `SensorService.getDevices()` called
   - Device list displayed in dropdown
   - First device auto-selected
   - `cargarTelemetria()` loads measurements

4. **Chart Rendering**
   - `MeasurementsResponse` received
   - ECharts options configured
   - Chart rendered with initial data

### Polling Mechanism

**Interval**: 30 seconds (30000ms)

**Implementation**:
```typescript
this.refreshSubscription = interval(30000).subscribe(() => {
  if (this.dispositivoSeleccionado) {
    this.cargarTelemetria();
  }
});
```

**Cleanup**:
```typescript
ngOnDestroy(): void {
  this.refreshSubscription?.unsubscribe();
}
```

**RxJS Operators Used**:
- `interval()` - Emits at regular intervals
- `subscribe()` - Subscribe to polling stream

---

## 🧪 Testing Strategy

### Unit Tests Structure

**Test Files Location**: `*.spec.ts`

**Test Runner**: Karma with Jasmine

**Example Test Pattern**:
```typescript
describe('AuthService', () => {
  let service: AuthService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [AuthService]
    });
    service = TestBed.inject(AuthService);
  });

  it('should authenticate valid user', () => {
    const result = service.login('admin', '1234');
    expect(result).toBe(true);
  });

  it('should reject invalid credentials', () => {
    const result = service.login('invalid', 'password');
    expect(result).toBe(false);
  });
});
```

**Running Tests**:
```bash
npm test  # Opens Karma in browser, runs tests in watch mode
```

---

## 🚀 Deployment Considerations

### Build for Production

```bash
npm run build
# Creates optimized, minified bundle in dist/
```

### Environment Configuration

**Current**: Hardcoded values in `sensor.service.ts`

**Recommended for Production**:
- Use `environment.ts` and `environment.prod.ts`
- Load API URL and token from environment variables
- Use Angular's `environment` imports for configuration

### CORS & Security

**Development**: Backend CORS allows localhost:4200

**Production**:
- Configure backend CORS properly
- Use HTTPS for all API calls
- Store tokens securely (HTTP-only cookies recommended)
- Implement token refresh mechanism

### Performance Optimization

**Current Build Budget**: 500KB initial, 1MB max

**Optimization Strategies**:
- Implement lazy loading for routes
- Code splitting by route
- Image optimization
- Tree-shaking unused code
- Minification and compression

---

## 🐛 Common Development Issues & Solutions

### Issue: API CORS Errors

**Symptom**: Console shows "Access to XMLHttpRequest blocked by CORS policy"

**Solution**:
- Ensure backend has CORS headers enabled
- Add correct origin to backend's CORS whitelist
- Backend should return `Access-Control-Allow-Origin: http://localhost:4200`

### Issue: Charts Not Rendering

**Symptom**: Empty chart area, no data displayed

**Solution**:
- Check browser console for ECharts errors
- Verify `datosActuales` contains valid data
- Ensure `opcionesGrafica` configuration is valid
- Check that `NgxEchartsDirective` is imported in component

### Issue: Polling Not Updating

**Symptom**: Dashboard data doesn't update every 30 seconds

**Solution**:
- Check if polling subscription still active
- Verify `dispositivoSeleccionado` is set
- Check browser DevTools Network tab for API calls
- Inspect RxJS subscription lifecycle

### Issue: Authentication State Lost on Refresh

**Symptom**: Dashboard redirects to login after page refresh

**Solution**:
- `isLoggedIn()` method checks localStorage flag
- Ensure localStorage is not being cleared
- Check browser privacy/incognito mode restrictions
- Verify AuthService singleton still intact

---

## 📋 Code Quality Standards

### TypeScript Standards

- **Strict Mode**: Enabled in `tsconfig.json`
- **No Any**: Avoid `any` type, use specific interfaces
- **Type Guards**: Implement for dynamic data
- **Error Handling**: Try-catch for async operations

### Component Standards

- **Standalone**: All components use standalone API
- **OnDestroy**: Implement for cleanup (subscriptions)
- **Change Detection**: Default (OnPush recommended for performance)
- **Naming**: PascalCase for classes, camelCase for properties

### Service Standards

- **Singleton**: Use `providedIn: 'root'`
- **Pure Functions**: Methods should have no side effects
- **Error Handling**: Return Observables for async, handle in component
- **Type Safety**: Always specify return types and parameter types

---

## 🔑 Environment Variables & Configuration

### Current Hardcoded Values

**Location**: `src/app/core/services/sensor.service.ts`

```typescript
private apiUrl = 'http://localhost:8000/api/v1';
private token = 'rroewuiygifdsyvcxuf7si7rwe12989437yre98u9438579932uehidwsdiu';
```

### Recommended Environment Setup

**Create**: `src/environments/environment.ts`

```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:8000/api/v1',
  apiToken: 'your-bearer-token-here'
};
```

**Create**: `src/environments/environment.prod.ts`

```typescript
export const environment = {
  production: true,
  apiUrl: 'https://api.aquaculture.production.com/api/v1',
  apiToken: process.env['API_TOKEN'] // From deployment secrets
};
```

**Update**: `sensor.service.ts`

```typescript
import { environment } from '../../environments/environment';

private apiUrl = environment.apiUrl;
private token = environment.apiToken;
```

---

## 📱 Responsive Design Breakpoints

**Tailwind CSS Default Breakpoints**:

| Class | Min-Width | Usage |
|-------|-----------|-------|
| (default) | 0px | Mobile first |
| `sm` | 640px | Small devices |
| `md` | 768px | Tablets |
| `lg` | 1024px | Desktops |
| `xl` | 1280px | Large screens |
| `2xl` | 1536px | Extra large screens |

**Implementation Example**:
```html
<!-- Responsive grid -->
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
  <!-- Cards responsive -->
</div>
```

---

## 🎯 Version & Compatibility Matrix

| Package | Version | Compatibility Notes |
|---------|---------|---------------------|
| Angular | 19.2.0 | Latest stable, signals support |
| TypeScript | 5.7.2 | Strict mode compatible |
| Node.js | 18+ | LTS recommended |
| npm | 9+ | Package management |
| Chrome | Latest | Primary test browser |
| RxJS | 7.8.0 | Observable patterns |

---

**Document Version**: 1.0
**Last Updated**: May 2026
**Author**: Development Team
**Status**: Current & Maintained
