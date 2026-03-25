export interface UserStats {
  balance: number;
  dataSharedToday: number; // in MB
  totalDataShared: number; // in GB
  activeDevices: number;
  referralEarnings: number;
}

export interface AppSettings {
  isSharing: boolean;
  dailyLimit: number; // in MB, 0 for unlimited
  useOnlyWifi: boolean;
  maxSpeed: number; // in Mbps
}
