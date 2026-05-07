import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { TelemetryData } from '../models/sensor.model';
import { MeasurementsResponse } from '../models/sensor.model'; 
@Injectable({
  providedIn: 'root'
})
export class SensorService {
  // TODO: Move to environment configuration
  private apiUrl = 'http://localhost:8000/api/v1';
  private token = 'rroewuiygifdsyvcxuf7si7rwe12989437yre98u9438579932uehidwsdiu';

  constructor(private http: HttpClient) { }

  private getHeaders() {
    return new HttpHeaders({
      'Authorization': `Bearer ${this.token}`
    });
  }

  getGlobalMeasurements(): Observable<MeasurementsResponse> {
    return this.http.get<MeasurementsResponse>(`${this.apiUrl}/measurements`, { headers: this.getHeaders() });
  }

  getDevices(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/devices`, { headers: this.getHeaders() });
  }

  getDeviceMeasurements(deviceId: string, minutes?: number): Observable<any> {
    let url = `${this.apiUrl}/devices/${deviceId}/measurements`;
    if (minutes && minutes > 0) {
      url += `?minutes=${minutes}`;
    }
    return this.http.get<any>(url, { headers: this.getHeaders() });
  }

  setDeviceState(deviceId: string, state: string): Observable<any> {
    const body = { state: state };
    return this.http.post<any>(`${this.apiUrl}/devices/${deviceId}/commands/set-state`, body, { headers: this.getHeaders() });
  }

  setDeviceInterval(deviceId: string, seconds: number): Observable<any> {
    const body = { seconds: seconds };
    return this.http.post<any>(`${this.apiUrl}/devices/${deviceId}/commands/set-interval`, body, { headers: this.getHeaders() });
  }
}