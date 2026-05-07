export interface TelemetryData {
  device_id: string;
  timestamp: string;
  ph: number;
  temperature: number;
  humidity: number;
  turbidity: number;
  state: string;
}

export interface MeasurementsResponse {
  items: TelemetryData[];
  limit: number;
  continuation_token: string | null;
}

export interface DeviceInfo {
  device_id: string;
  connection_state: string;
}
