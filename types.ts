export interface DataPlan {
  id: number;
  name: string;
  duration: string;
  durationHours: number;
  price: number;
  description: string;
  color: string;
}

export interface ActivePlanInfo {
  plan: DataPlan;
  expiryTime: number;
  currentUsageMB: number;
}

export enum PaymentMethod {
  MTN = 'MTN',
  AIRTEL = 'AIRTEL',
}

export enum AppView {
  USER = 'USER',
  ADMIN = 'ADMIN',
}