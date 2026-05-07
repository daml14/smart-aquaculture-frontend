# 📊 Smart Aquaculture Frontend - Documentación Completa

## 🎯 Descripción General del Proyecto

**Smart Aquaculture Frontend** es una aplicación web moderna construida con **Angular 19** que funciona como panel de control (dashboard) para un sistema inteligente de acuicultura. La aplicación permite monitorear sensores en tiempo real, visualizar datos de telemetría mediante gráficos interactivos y controlar dispositivos IoT conectados a un backend en FastAPI.

### Objetivos Principales
- ✅ Monitoreo en tiempo real de parámetros acuícolas (pH, temperatura, humedad, turbidez)
- ✅ Visualización de datos mediante gráficos interactivos
- ✅ Control y configuración remota de dispositivos
- ✅ Autenticación segura de usuarios
- ✅ Interface responsiva y moderna con Tailwind CSS

---

## 📁 Estructura de Carpetas

```
smart-aquaculture-frontend/
│
├── 📄 package.json                 # Dependencias del proyecto
├── 📄 angular.json                 # Configuración de Angular CLI
├── 📄 tailwind.config.js           # Configuración de Tailwind CSS
├── 📄 tsconfig.json                # Configuración de TypeScript
├── 📄 tsconfig.app.json            # TS config para aplicación
├── 📄 tsconfig.spec.json           # TS config para tests
├── 📄 README.md                    # README estándar de Angular
│
├── 📂 public/                      # Archivos estáticos públicos
│
├── 📂 src/                         # Código fuente principal
│   │
│   ├── 📄 main.ts                  # Punto de entrada de la aplicación
│   ├── 📄 index.html               # Plantilla HTML principal
│   ├── 📄 styles.css               # Estilos globales
│   │
│   └── 📂 app/                     # Módulo principal de la aplicación
│       │
│       ├── 📄 app.component.ts     # Componente raíz
│       ├── 📄 app.component.html   # Template del componente raíz
│       ├── 📄 app.component.css    # Estilos del componente raíz
│       ├── 📄 app.component.spec.ts # Tests del componente raíz
│       ├── 📄 app.config.ts        # Configuración de providers de Angular
│       ├── 📄 app.routes.ts        # Definición de rutas de la aplicación
│       │
│       ├── 📂 core/                # Servicios, guards y modelos compartidos
│       │   │
│       │   ├── 📂 guards/          # Guards de Angular (protección de rutas)
│       │   │   └── 📄 auth.guard.ts # Guard que protege las rutas autenticadas
│       │   │
│       │   ├── 📂 models/          # Interfaces y modelos de datos
│       │   │   └── 📄 sensor.model.ts # Interfaces para datos de sensores
│       │   │
│       │   └── 📂 services/        # Servicios core (inyectables)
│       │       ├── 📄 auth.service.ts # Servicio de autenticación
│       │       ├── 📄 auth.service.spec.ts # Tests del servicio auth
│       │       ├── 📄 sensor.service.ts # Servicio de APIs de sensores
│       │       └── 📄 sensor.service.spec.ts # Tests del servicio sensor
│       │
│       └── 📂 pages/               # Componentes de página (rutas principales)
│           │
│           ├── 📂 dashboard/       # Página principal de monitoreo
│           │   ├── 📄 dashboard.component.ts
│           │   ├── 📄 dashboard.component.html
│           │   ├── 📄 dashboard.component.css
│           │   ├── 📄 dashboard.component.spec.ts
│           │   │
│           │   └── 📂 settings-modal/ # Modal de configuración (subcomponente)
│           │       └── 📄 settings-modal.component.ts
│           │
│           └── 📂 login/           # Página de login/registro
│               ├── 📄 login.component.ts
│               ├── 📄 login.component.html
│               ├── 📄 login.component.css
│               └── 📄 login.component.spec.ts
```

---

## 🏗️ Arquitectura de la Aplicación

### Flujo de Navegación

```
┌─────────────────────────────────────────────────┐
│           URL: http://localhost:4200            │
└──────────────────┬──────────────────────────────┘
                   │
                   ▼
          ┌─────────────────┐
          │   app.routes    │ (Router Configuration)
          └────────┬────────┘
                   │
        ┌──────────┼──────────┐
        │          │          │
        ▼          ▼          ▼
    '' (redirect) login   dashboard
                   │          │
                   │          └─── CanActivate: authGuard
                   │                (Verifica autenticación)
                   │
        ┌──────────┴──────────┐
        │                     │
    ✅ LOGIN            🔒 PROTECTED
```

### Flujo de Datos

```
┌────────────────────────────────────────┐
│         Login Component                 │
│  (login.component.ts/html/css)         │
└─────────────────┬──────────────────────┘
                  │ authService.login()
                  │ authService.register()
                  ▼
         ┌─────────────────┐
         │  AuthService    │
         └────────┬────────┘
                  │ localStorage
                  ▼
         ┌──────────────────┐
         │  Browser Storage │
         │ (isAuthenticated)│
         └──────────────────┘


┌────────────────────────────────────────────────┐
│        Dashboard Component                      │
│ (dashboard.component.ts/html/css)              │
└─────────────────┬──────────────────────────────┘
                  │
        ┌─────────┴──────────┐
        │                    │
        ▼                    ▼
┌────────────────┐  ┌─────────────────────┐
│ SensorService  │  │ SettingsModalComponent
└────────┬───────┘  │ (settings-modal.component.ts)
         │          └─────────────────────┘
         │
         ▼
┌──────────────────────────────┐
│  Backend API (FastAPI)       │
│  http://localhost:8000/api/v1│
│  Bearer Token: xxxxxx        │
└──────────────────────────────┘
         │
    ┌────┴─────────────────────────┐
    │                              │
    ▼                              ▼
 /measurements            /devices/{id}/measurements
 /devices                 /devices/{id}/commands/...
```

---

## 🔐 Autenticación y Guards

### Auth Guard (`core/guards/auth.guard.ts`)
- **Propósito**: Proteger rutas que requieren autenticación
- **Ubicación**: `core/guards/auth.guard.ts`
- **Uso**: Aplicado en la ruta `/dashboard` mediante `canActivate: [authGuard]`
- **Lógica**: Verifica que `localStorage.isAuthenticated === 'true'`

### Auth Service (`core/services/auth.service.ts`)

**Métodos principales:**

| Método | Parámetros | Retorna | Descripción |
|--------|-----------|---------|------------|
| `login()` | usuario, contraseña | boolean | Valida credenciales contra localStorage |
| `register()` | nombre, usuario, contraseña | boolean | Registra nuevo usuario |
| `logout()` | - | void | Limpia sesión |
| `isLoggedIn()` | - | boolean | Verifica si hay sesión activa |

**Almacenamiento:**
- ✅ `app_users` (localStorage) - Array de usuarios registrados
- ✅ `isAuthenticated` (localStorage) - Flag de sesión activa
- 📌 Usuario por defecto: `admin` / `1234`

---

## 📊 Componentes Principales

### 1. **Dashboard Component** 🎯
**Archivo**: `pages/dashboard/dashboard.component.ts`

**Responsabilidades:**
- Mostrar datos en tiempo real de sensores
- Renderizar gráficos interactivos con ECharts
- Permitir selección de dispositivos
- Filtrar datos por rango de tiempo
- Control de dispositivos (encendido/apagado, cambiar intervalo)
- Mostrar modal de configuración

**Variables de Estado:**
```typescript
datosActuales: any;              // Datos telemetría actuales
dispositivos: any[];             // Lista de dispositivos IoT
dispositivoSeleccionado: string; // ID del dispositivo activo
opcionesGrafica: any;            // Config. de gráficos ECharts
minutosFiltro: number = 60;      // Rango de datos a mostrar
intervaloSegundos: number = 30;  // Intervalo de medición
limites: {                       // Límites de alertas
  tempMax: 30,
  tempMin: 20,
  phMax: 8.5,
  phMin: 6.5,
  humMax: 80,
  turbMax: 10
}
```

**Ciclo de Vida:**
- `ngOnInit()`: Carga dispositivos, inicia polling cada 30s
- `ngOnDestroy()`: Detiene el polling de actualizaciones

**Métodos Principales:**
- `cargarTelemetria()` - Fetch de datos del API
- `cambiarDispositivo()` - Actualiza datos al cambiar dispositivo
- `cambiarFiltroTiempo()` - Recarga datos con nuevo filtro
- `cerrarSesion()` - Logout y redirección a login

---

### 2. **Login Component** 🔑
**Archivo**: `pages/login/login.component.ts`

**Responsabilidades:**
- Mostrar formulario de login/registro
- Validar credenciales
- Crear nuevas cuentas de usuario
- Redirigir tras autenticación exitosa

**Variables de Estado:**
```typescript
isLoginMode: boolean = true; // Toggle entre login y registro
```

**Métodos:**
- `toggleMode()` - Cambia entre pantalla de login y registro
- `onLogin(usuario, contraseña)` - Procesa inicio de sesión
- `onRegister(nombre, usuario, contraseña, confirmar)` - Registro de nuevo usuario

**Validaciones:**
- ✅ Campos requeridos
- ✅ Coincidencia de contraseñas (en registro)
- ✅ Evita nombres de usuario duplicados

---

### 3. **Settings Modal Component** ⚙️
**Archivo**: `pages/dashboard/settings-modal/settings-modal.component.ts`

**Responsabilidades:**
- Modal para configurar dispositivos
- Cambiar estado de dispositivos (on/off)
- Ajustar intervalo de medición

**Importación**: Incluido en `DashboardComponent.imports`

---

## 🔧 Servicios Core

### AuthService (`core/services/auth.service.ts`)

**Tipo**: Singleton (`providedIn: 'root'`)

```typescript
// Constructor
constructor() {
  // Crea usuario admin por defecto en primera ejecución
}

// Métodos
login(usuario: string, contrasena: string): boolean
register(nombre: string, usuario: string, contrasena: string): boolean
logout(): void
isLoggedIn(): boolean
```

**Almacenamiento Local:**
```json
{
  "app_users": [
    {
      "usuario": "admin",
      "contrasena": "1234",
      "nombre": "Administrador"
    }
  ],
  "isAuthenticated": "true"
}
```

---

### SensorService (`core/services/sensor.service.ts`)

**Tipo**: Singleton (`providedIn: 'root'`)

**Base URL**: `http://localhost:8000/api/v1`

**Token Bearer**: `rroewuiygifdsyvcxuf7si7rwe12989437yre98u9438579932uehidwsdiu`

**Métodos HTTP:**

| Método | Endpoint | HTTP | Parámetros | Retorna |
|--------|----------|------|-----------|---------|
| `getGlobalMeasurements()` | `/measurements` | GET | - | `MeasurementsResponse` |
| `getDevices()` | `/devices` | GET | - | `any[]` |
| `getDeviceMeasurements()` | `/devices/{id}/measurements` | GET | deviceId, minutes? | `any` |
| `setDeviceState()` | `/devices/{id}/commands/set-state` | POST | deviceId, state | `any` |
| `setDeviceInterval()` | `/devices/{id}/commands/set-interval` | POST | deviceId, seconds | `any` |

**Ejemplo de Uso:**
```typescript
this.sensorService.getDevices().subscribe(devices => {
  this.dispositivos = devices;
});

this.sensorService.getDeviceMeasurements('device_123', 60)
  .subscribe(data => {
    this.datosActuales = data;
  });
```

---

## 📋 Modelos de Datos

### TelemetryData Interface
**Archivo**: `core/models/sensor.model.ts`

```typescript
export interface TelemetryData {
  device_id: string;      // ID único del dispositivo
  timestamp: string;      // Marca de tiempo ISO 8601
  ph: number;             // Nivel de pH del agua
  temperature: number;    // Temperatura en °C
  humidity: number;       // Humedad relativa %
  turbidity: number;      // Turbidez del agua
  state: string;          // Estado del dispositivo (ON/OFF)
}
```

### MeasurementsResponse Interface
```typescript
export interface MeasurementsResponse {
  items: TelemetryData[];           // Array de mediciones
  limit: number;                    // Límite de registros
  continuation_token: string | null; // Token para paginación
}
```

### DeviceInfo Interface
```typescript
export interface DeviceInfo {
  device_id: string;        // ID único del dispositivo
  connection_state: string; // Estado de conexión
}
```

---

## 🎨 Tecnologías y Dependencias

### Framework Principal
- **Angular 19.2.0** - Framework frontend moderno
  - Router - Enrutamiento de aplicación
  - Forms - Manejo de formularios reactivos
  - HttpClient - Peticiones HTTP

### UI y Visualización
- **ngx-echarts 19.0.0** - Gráficos interactivos
- **echarts 6.0.0** - Motor de gráficos (dependencia de ngx-echarts)
- **Tailwind CSS 3.4.19** - Framework de estilos utilitarios

### Utilidades
- **RxJS 7.8.0** - Programación reactiva (Observables)
- **tslib 2.3.0** - Librería de utilidades TypeScript
- **zone.js 0.15.0** - Manejo de zonas asincrónicas

### Desarrollo y Testing
- **TypeScript 5.7.2** - Lenguaje compilado a JavaScript
- **Angular CLI 19.2.8** - Herramienta de desarrollo
- **Karma 6.4.0** - Test runner
- **Jasmine 5.6.0** - Framework de testing
- **PostCSS 8.5.14** - Procesador de CSS

---

## 🚀 Instrucciones de Uso

### Requisitos Previos
- Node.js (v18+)
- npm o yarn
- Angular CLI globalmente instalado

### Instalación y Ejecución

```bash
# 1. Instalar dependencias
npm install

# 2. Iniciar servidor de desarrollo
npm start
# La aplicación estará disponible en http://localhost:4200

# 3. Compilar para producción
npm run build
# Los artefactos compilados estarán en dist/

# 4. Ejecutar tests unitarios
npm test

# 5. Monitorear cambios en modo desarrollo
npm run watch
```

### Credenciales por Defecto
- **Usuario**: `admin`
- **Contraseña**: `1234`

### Flujo de Uso Típico

1. **Login**: Ingresa con credenciales o crea nueva cuenta
2. **Dashboard**: Accede a panel de monitoreo
3. **Selecciona Dispositivo**: Elige un dispositivo IoT de la lista
4. **Visualiza Datos**: Observa gráficos en tiempo real
5. **Filtra Datos**: Ajusta rango de tiempo (últimas X horas)
6. **Controla Dispositivos**: Cambia estado o intervalo de medición
7. **Configuración**: Abre modal de ajustes
8. **Logout**: Cierra sesión

---

## 📡 Conexión con Backend

### Configuración API

**URL Base**: `http://localhost:8000/api/v1`

**Headers:**
```
Authorization: Bearer rroewuiygifdsyvcxuf7si7rwe12989437yre98u9438579932uehidwsdiu
Content-Type: application/json
```

### Endpoints Esperados

```
GET  /api/v1/measurements
GET  /api/v1/devices
GET  /api/v1/devices/{device_id}/measurements?minutes={X}
POST /api/v1/devices/{device_id}/commands/set-state
POST /api/v1/devices/{device_id}/commands/set-interval
```

### 📝 Nota Importante
- La URL del API y el token están actualmente hardcodeados en `sensor.service.ts`
- **TODO**: Cambiar por variables de entorno en producción
- El backend (Manuel) debe estar ejecutándose en `localhost:8000`

---

## 🔄 Polling y Actualización de Datos

### Configuración Actual
- **Intervalo de refresco**: 30 segundos
- **Lugar**: `dashboard.component.ts` en `ngOnInit()`

```typescript
this.refreshSubscription = interval(30000).subscribe(() => {
  if (this.dispositivoSeleccionado) this.cargarTelemetria();
});
```

### Limpieza
- Se detiene automáticamente en `ngOnDestroy()`
- Evita memory leaks al destruir componente

---

## 🎯 Características Principales

✅ **Autenticación**: Login y registro de usuarios con localStorage

✅ **Monitoreo en Tiempo Real**: Polling cada 30 segundos

✅ **Gráficos Interactivos**: Visualización con ECharts (líneas, barras)

✅ **Control Remoto**: Encendido/apagado y ajuste de intervalo de dispositivos

✅ **Filtros de Datos**: Por rango de tiempo (últimas X horas/minutos)

✅ **Responsivo**: Tailwind CSS para adaptar a distintos tamaños

✅ **Modales**: Configuración de dispositivos en modal

✅ **Guards de Rutas**: Protección de vistas autenticadas

✅ **Standalone Components**: Componentes sin módulos en Angular 19

✅ **RxJS Reactivo**: Gestión de estado con Observables

---

## ⚠️ Consideraciones y Notas

### Seguridad
- ⚠️ Las credenciales se almacenan en localStorage (no seguro para producción)
- ⚠️ El token Bearer está hardcodeado (debe usar variables de entorno)
- 💡 Implementar JWT tokens y httpInterceptor para producción

### Performance
- El polling cada 30 segundos puede aumentar carga en el API
- Considerar WebSockets para actualizaciones más eficientes

### Testing
- Existen archivos `.spec.ts` para tests unitarios
- Ejecutar con `npm test` usando Karma/Jasmine

### Build
- Tamaño máximo de bundle: 500KB en producción
- Tamaño máximo de estilos de componente: 4KB

---

## 📞 Estructura de Archivos de Configuración

| Archivo | Propósito |
|---------|-----------|
| `angular.json` | Configuración del proyecto Angular |
| `tsconfig.json` | Configuración general de TypeScript |
| `tsconfig.app.json` | TS config para la aplicación |
| `tsconfig.spec.json` | TS config para tests |
| `tailwind.config.js` | Configuración de Tailwind CSS |
| `package.json` | Dependencias y scripts npm |

---

## 🔗 Referencias Útiles

- [Angular 19 Documentation](https://angular.dev)
- [ECharts Documentation](https://echarts.apache.org)
- [Tailwind CSS Documentation](https://tailwindcss.com)
- [RxJS Documentation](https://rxjs.dev)

---

## 📌 Próximos Pasos Sugeridos

1. **Seguridad**: Implementar autenticación JWT en lugar de localStorage
2. **API**: Pasar URL y token a variables de entorno (.env)
3. **Estado Global**: Considerar NgRx para gestión centralizada
4. **Testing**: Aumentar cobertura de tests unitarios
5. **Documentación**: Mantener actualizada la documentación API
6. **PWA**: Convertir a Progressive Web App (service workers)
7. **Responsive**: Mejorar para mobile devices
8. **Optimización**: Lazy loading de módulos y componentes

---

**Última actualización**: Mayo 2026
**Versión**: 1.0.0
**Estado**: 🟢 Activo en desarrollo
