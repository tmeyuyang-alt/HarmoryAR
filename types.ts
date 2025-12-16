export type NavigationItem = 'connect' | 'control' | 'data' | 'logs' | 'settings';

export interface DeviceStatus {
  id: string;
  name: string;
  battery: number;
  bluetooth: boolean;
  wifi: boolean;
  connectedDuration: number; // in seconds
}

export interface LayoutModule {
  id: string;
  title: string;
  description: string;
  isActive: boolean;
}

export interface LogEntry {
  id: string;
  timestamp: string;
  speaker: 'Doctor' | 'Patient' | 'System';
  content: string;
}
