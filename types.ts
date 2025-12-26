export enum VehicleCategory {
  SUV = 'SUV',
  SEDAN = 'Sedan',
  ELECTRIC = 'Electric',
  BUS = 'Bus',
  VAN = 'Van',
  JEEP = 'Jeep',
  CAR = 'Car'
}

export interface Vehicle {
  id: string;
  model: string;
  category: VehicleCategory;
  imageUrl: string;
  subCategories?: string[];
}

export interface TourLocationDetail {
  name: string;
  subtitle?: string;
  description: string;
  highlights?: string[];
}

export interface Tour {
  id: string;
  title: string;
  duration: string;
  location: string;
  imageUrl: string;
  description: string;
  itinerary: { day: string; activity: string }[];
  locationDetails: TourLocationDetail[];
  inclusions: string[];
  exclusions: string[];
  highlights: string[];
  quote?: string;
  note?: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  recommendedVehicleIds?: string[];
  recommendedTourIds?: string[];
  isError?: boolean;
}