export type Language = 'ckb' | 'bad' | 'ar' | 'en';

export type Direction = 'rtl' | 'ltr';

export interface TrackingStep {
  title: string;
  location: string;
  timestamp: string;
  completed: boolean;
  active?: boolean;
}

export interface TrackingDetails {
  trackingId: string;
  sender: string;
  recipient: string;
  origin: string;
  destination: string;
  status: 'in_transit' | 'out_for_delivery' | 'delivered' | 'processing';
  statusText: string;
  estimatedDelivery: string;
  weight: string;
  steps: TrackingStep[];
}

export interface ServiceItem {
  id: string;
  titleKey: string;
  descKey: string;
  badgeKey: string;
  iconName: string;
  features: string[];
}

export interface BranchLocation {
  id: string;
  cityKey: string;
  addressKey: string;
  phone: string;
  hoursKey: string;
  mapCoordinates: string;
  managerName?: string;
  isMainHub?: boolean;
}

export interface RateEstimate {
  origin: string;
  destination: string;
  weight: number;
  speed: 'standard' | 'express';
  costIqd: number;
  costUsd: number;
  estimatedDays: string;
}
