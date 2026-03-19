import { z } from "zod";

// ============== PERSONA TYPES ==============
export type PersonaType = "experientialist" | "logistics" | "anxious" | "parent" | "luxury";

export interface Persona {
  id: PersonaType;
  name: string;
  tagline: string;
  icon: string;
  color: string;
}

// ============== USER PROFILE ==============
export interface UserProfile {
  id: string;
  name: string;
  email: string;
  persona: PersonaType;
  interests: string[];
  dietaryRestrictions: string[];
  mobilityNeeds: string[];
  language: string;
  loyaltyTier: "bronze" | "silver" | "gold" | "platinum";
  loyaltyPoints: number;
  onboardingComplete: boolean;
}

// ============== FLIGHT ==============
export type FlightStatus = "on-time" | "delayed" | "boarding" | "departed" | "arrived" | "cancelled";

export interface Flight {
  id: string;
  flightNumber: string;
  airline: string;
  airlineLogo: string;
  origin: { code: string; name: string; city: string };
  destination: { code: string; name: string; city: string };
  departureTime: string;
  arrivalTime: string;
  gate: string;
  terminal: string;
  status: FlightStatus;
  statusMessage?: string;
}

// ============== AIRPORT OPERATIONAL ==============
export interface SecurityCheckpoint {
  id: string;
  name: string;
  terminal: string;
  waitTimeMinutes: number;
  status: "open" | "closed" | "busy";
}

export interface GateInfo {
  id: string;
  gate: string;
  terminal: string;
  x: number;
  y: number;
}

// ============== DINING ==============
export interface Restaurant {
  id: string;
  name: string;
  cuisine: string;
  description: string;
  image: string;
  rating: number;
  reviewCount: number;
  priceLevel: 1 | 2 | 3 | 4;
  waitTimeMinutes: number;
  distance: string;
  terminal: string;
  gate: string;
  hours: string;
  isOpen: boolean;
  tags: string[];
  isLocal: boolean;
  chefStory?: string;
  menu: MenuItem[];
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image?: string;
  dietary: string[];
  isPopular?: boolean;
}

// ============== RETAIL ==============
export interface Store {
  id: string;
  name: string;
  category: string;
  description: string;
  image: string;
  terminal: string;
  gate: string;
  hours: string;
  isOpen: boolean;
  priceLevel: 1 | 2 | 3 | 4;
  tags: string[];
  isLocal: boolean;
  hasSpecialOffer: boolean;
  specialOfferText?: string;
  artisanStory?: string;
}

// ============== WELLNESS ==============
export interface WellnessService {
  id: string;
  name: string;
  category: "spa" | "meditation" | "fitness" | "sleep" | "shower" | "grooming";
  description: string;
  image: string;
  terminal: string;
  duration: number;
  price: number;
  rating: number;
  reviewCount: number;
  availableSlots: string[];
  tags: string[];
}

// ============== ENTERTAINMENT ==============
export interface Entertainment {
  id: string;
  name: string;
  category: "art" | "culture" | "gaming" | "cinema" | "photography" | "reading";
  description: string;
  image: string;
  terminal: string;
  isFree: boolean;
  currentVisitors: number;
  isPhotoSpot: boolean;
  tags: string[];
}

// ============== JOURNEY PLANNER ==============
export interface ItineraryItem {
  id: string;
  time: string;
  endTime: string;
  title: string;
  description: string;
  type: "dining" | "retail" | "wellness" | "entertainment" | "transit" | "flight";
  location?: string;
  icon: string;
}

export interface JourneyTemplate {
  id: string;
  name: string;
  description: string;
  persona: PersonaType;
  duration: string;
  items: ItineraryItem[];
  tags: string[];
}

// ============== NOTIFICATIONS ==============
export interface AppNotification {
  id: string;
  type: "gate-change" | "boarding" | "delay" | "offer" | "booking" | "general";
  title: string;
  message: string;
  time: string;
  read: boolean;
  urgent: boolean;
}

// ============== BOOKING ==============
export interface Booking {
  id: string;
  type: "dining" | "wellness" | "retail";
  itemName: string;
  time: string;
  status: "confirmed" | "pending" | "completed" | "cancelled";
  location: string;
}

// ============== MAP ==============
export interface MapPoint {
  id: string;
  name: string;
  type: "gate" | "restaurant" | "store" | "wellness" | "restroom" | "security" | "lounge" | "entertainment" | "charging" | "atm" | "info";
  x: number;
  y: number;
  terminal: string;
  floor: number;
}

// ============== VALIDATION ==============
export const onboardingSchema = z.object({
  persona: z.enum(["experientialist", "logistics", "anxious", "parent", "luxury"]),
  interests: z.array(z.string()).min(1),
  dietaryRestrictions: z.array(z.string()).optional(),
  mobilityNeeds: z.array(z.string()).optional(),
});

export const flightInputSchema = z.object({
  flightNumber: z.string().min(2).max(10),
});

export const bookingSchema = z.object({
  serviceId: z.string(),
  time: z.string(),
  type: z.enum(["dining", "wellness", "retail"]),
});
