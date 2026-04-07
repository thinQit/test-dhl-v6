export interface NavItem {
  label: string;
  href: string;
}

export interface Cta {
  label: string;
  href: string;
}

export interface TrackingEvent {
  dateTime: string;
  location: string;
  event: string;
}

export interface TrackingResponse {
  trackingNumber: string;
  status: string;
  eta: string;
  events: TrackingEvent[];
}

export interface ContactPayload {
  fullName: string;
  company: string;
  email: string;
  phone?: string;
  topic?: string;
  shipmentType?: string;
  avgWeeklyShipments?: string;
  originCountry?: string;
  destinationCountries?: string;
  message: string;
}

export interface ApiMessageResponse {
  ok: boolean;
  message: string;
}
