import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SensorService } from '../../core/services/sensor.service';
import { Subscription, interval } from 'rxjs';
import { NgxEchartsDirective } from 'ngx-echarts';
import { Router } from '@angular/router';
import { SettingsModalComponent } from './settings-modal/settings-modal.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, NgxEchartsDirective, FormsModule, SettingsModalComponent],
  templateUrl: './dashboard.component.html'
})
export class DashboardComponent implements OnInit, OnDestroy {
  
  datosActuales: any;
  dispositivos: any[] = [];
  dispositivoSeleccionado = '';
  opcionesGrafica: any;
  enviandoComando = false;
  minutosFiltro: number = 60;
  intervaloSegundos: number = 30;
  mostrarAjustes = false;

  limites = {
    tempMax: 30,
    tempMin: 20,
    phMax: 8.5,
    phMin: 6.5,
    humMax: 80,
    turbMax: 10
  };

  private refreshSubscription?: Subscription;

  constructor(private sensorService: SensorService, private router: Router) {}

  ngOnInit(): void {
    this.sensorService.getDevices().subscribe(devices => {
      this.dispositivos = devices;
      if (devices.length > 0) {
        this.dispositivoSeleccionado = devices[0].device_id;
        this.cargarTelemetria();
      }
    });

    this.refreshSubscription = interval(30000).subscribe(() => {
      if (this.dispositivoSeleccionado) this.cargarTelemetria();
    });
  }

  ngOnDestroy(): void {
    this.refreshSubscription?.unsubscribe();
  }

  cerrarSesion() {
    localStorage.removeItem('token');
    this.router.navigate(['/login']);
  }

  cambiarDispositivo(event: any) {
    this.dispositivoSeleccionado = event.target.value;
    this.datosActuales = null;
    this.cargarTelemetria();
  }

  cambiarFiltroTiempo() {
    this.datosActuales = null;
    this.cargarTelemetria();
  }

  // Verify sensor values against alarm thresholds
  verificarAlarmas() {
    if (!this.datosActuales) return;

    let mensaje = "";
    if (this.datosActuales.temperature > this.limites.tempMax) mensaje += "- Temperature too high\n";
    if (this.datosActuales.temperature < this.limites.tempMin) mensaje += "- Temperature too low\n";
    if (this.datosActuales.ph > this.limites.phMax || this.datosActuales.ph < this.limites.phMin) mensaje += "- pH out of range\n";
    if (this.datosActuales.turbidity > this.limites.turbMax) mensaje += "- Critical turbidity detected\n";

    if (mensaje !== "") {
      alert("🚨 ALARM ON " + this.dispositivoSeleccionado + ":\n" + mensaje);
    }
  }

  extraerDatosDelBody(bodyRaw: any): any {
    if (!bodyRaw) return {};
    if (typeof bodyRaw === 'object') return bodyRaw;
    
    if (typeof bodyRaw === 'string') {
      try {
        return JSON.parse(bodyRaw);
      } catch {
        try {
          return JSON.parse(atob(bodyRaw));
        } catch (e) {
          console.error("Error decoding telemetry data:", e);
          return {};
        }
      }
    }
    return {};
  }

  cargarTelemetria() {
    this.sensorService.getDeviceMeasurements(this.dispositivoSeleccionado, this.minutosFiltro).subscribe({
      next: (response: any) => {
        if (response.items && response.items.length > 0) {
          const rawData: any = response.items[0];
          const decodedBody = this.extraerDatosDelBody(rawData.Body);
          
          this.datosActuales = {
            device_id: rawData.SystemProperties?.['iothub-connection-device-id'] || this.dispositivoSeleccionado,
            timestamp: rawData._ts * 1000,
            temperature: decodedBody.temperature,
            ph: decodedBody.ph,
            humidity: decodedBody.humidity,
            turbidity: decodedBody.turbidity,
            state: decodedBody.state || 'active'
          };

          this.configurarGrafica(response.items);
          this.verificarAlarmas();
        } else {
          this.datosActuales = { state: 'inactive' };
        }
      },
      error: (err) => {
        console.error("Error loading telemetry:", err);
        this.datosActuales = { state: 'error' };
      }
    });
  }

  // Configure ECharts visualization with sensor data
  configurarGrafica(itemsCrudos: any[]) {
    const datos = [...itemsCrudos].reverse().map(raw => {
      const body = this.extraerDatosDelBody(raw.Body);
      return {
        hora: new Date(raw._ts * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        temp: body.temperature,
        ph: body.ph,
        hum: body.humidity,
        turb: body.turbidity
      };
    });

    this.opcionesGrafica = {
      tooltip: { trigger: 'axis', axisPointer: { type: 'cross' } },
      legend: { data: ['Temp °C', 'pH', 'Humedad %', 'Turbidez NTU'], top: 0 },
      grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
      xAxis: { type: 'category', boundaryGap: false, data: datos.map(d => d.hora) },
      yAxis: [
        { type: 'value', name: 'Valores', position: 'left', splitLine: { show: true, lineStyle: { type: 'dashed', color: '#f1f5f9' } } }, 
        { type: 'value', name: 'pH', position: 'right', min: 0, max: 14, splitLine: { show: false } } 
      ],
      series: [
        { name: 'Temp °C', type: 'line', smooth: true, data: datos.map(d => d.temp), color: '#f97316', symbol: 'none' }, 
        { name: 'pH', type: 'line', smooth: true, yAxisIndex: 1, data: datos.map(d => d.ph), color: '#10b981', symbol: 'none' }, 
        { name: 'Humedad %', type: 'line', smooth: true, data: datos.map(d => d.hum), color: '#3b82f6', symbol: 'none' }, 
        { name: 'Turbidez NTU', type: 'line', smooth: true, data: datos.map(d => d.turb), color: '#eab308', symbol: 'none' } 
      ]
    };
  }

  // Send device state change command (ON/OFF)
  cambiarEstadoDispositivo(nuevoEstado: string) {
    if (!this.dispositivoSeleccionado) return;
    this.enviandoComando = true;
    this.sensorService.setDeviceState(this.dispositivoSeleccionado, nuevoEstado).subscribe({
      next: () => {
        this.datosActuales.state = nuevoEstado;
        this.enviandoComando = false;
        alert(`Command executed successfully on ${this.dispositivoSeleccionado}`);
      },
      error: (err) => {
        console.error(err);
        this.enviandoComando = false;
        alert('Error sending command.');
      }
    });
  }

  // Update device measurement interval
  cambiarIntervalo() {
    if (!this.dispositivoSeleccionado || this.intervaloSegundos < 1) return;
    this.enviandoComando = true;
    this.sensorService.setDeviceInterval(this.dispositivoSeleccionado, this.intervaloSegundos).subscribe({
      next: (res) => {
        this.enviandoComando = false;
        alert(`Interval for ${this.dispositivoSeleccionado} updated.`);
      },
      error: (err) => {
        console.error(err);
        this.enviandoComando = false;
        alert('Error changing interval.');
      }
    });
  }
}