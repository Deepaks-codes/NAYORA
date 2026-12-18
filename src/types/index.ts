export type UserRole =
  | 'farmer'
  | 'equipment_owner'
  | 'expert'
  | 'buyer'
  | 'agri_admin'
  | 'platform_admin';

export type SupportedLanguage =
  | 'en'
  | 'ta'
  | 'hi'
  | 'te'
  | 'ml'
  | 'kn';

export interface UserProfile {
  id: string;
  full_name: string;
  email: string;
  mobile: string;
  role: UserRole;
  preferred_language: SupportedLanguage;
  state: string;
  district: string;
  village: string;
  avatar_url?: string;
  verified: boolean;
  created_at: string;
}

export type EquipmentCategory =
  | 'Tractor'
  | 'Rotavator'
  | 'Cultivator'
  | 'Seed drill'
  | 'Harvester'
  | 'Sprayer'
  | 'Thresher'
  | 'Irrigation equipment'
  | 'Other agricultural machinery';

export interface EquipmentItem {
  id: string;
  owner_id: string;
  owner_name: string;
  owner_phone?: string;
  name: string;
  category: EquipmentCategory;
  description: string;
  price_per_day: number;
  price_unit: 'day' | 'hour' | 'acre';
  location_state: string;
  location_district: string;
  location_village: string;
  horsepower?: string;
  brand?: string;
  year?: number;
  fuel_type?: string;
  available: boolean;
  verified: boolean;
  rating: number;
  review_count: number;
  image_url: string;
  specs: Record<string, string>;
  created_at: string;
}

export type BookingStatus =
  | 'PENDING'
  | 'APPROVED'
  | 'ACTIVE'
  | 'COMPLETED'
  | 'REJECTED'
  | 'CANCELLED';

export type PaymentStatus = 'UNPAID' | 'SIMULATED_PAID' | 'PAID';

export interface EquipmentBooking {
  id: string;
  equipment_id: string;
  equipment_name: string;
  equipment_image: string;
  farmer_id: string;
  farmer_name: string;
  owner_id: string;
  owner_name: string;
  start_date: string;
  end_date: string;
  total_days: number;
  total_amount: number;
  status: BookingStatus;
  payment_status: PaymentStatus;
  notes?: string;
  created_at: string;
  updated_at: string;
}

export interface EquipmentReview {
  id: string;
  equipment_id: string;
  booking_id: string;
  reviewer_id: string;
  reviewer_name: string;
  rating: number;
  comment: string;
  created_at: string;
}

export interface CropGuide {
  id: string;
  name: string;
  category: 'Cereals' | 'Pulses' | 'Oilseeds' | 'Vegetables' | 'Fruits' | 'Cash Crops';
  season: string;
  duration_days: string;
  soil_type: string;
  climate: string;
  irrigation: string;
  fertilizer: string;
  yield_estimate: string;
  image_url: string;
  is_favorite?: boolean;
}

export interface MarketPrice {
  id: string;
  crop_name: string;
  market_name: string;
  state: string;
  district: string;
  min_price: number;
  max_price: number;
  modal_price: number;
  unit: string;
  source: string;
  is_demo: boolean;
  updated_at: string;
}

export interface GovernmentScheme {
  id: string;
  title: string;
  department: string;
  category: 'Subsidy' | 'Insurance' | 'Credit' | 'Machinery' | 'Training';
  summary: string;
  eligibility_criteria: string[];
  required_documents: string[];
  official_url: string;
  max_benefit: string;
  state: string;
}

export interface SchemeApplication {
  id: string;
  scheme_id: string;
  scheme_title: string;
  user_id: string;
  status: 'Draft' | 'Submitted' | 'Under Review' | 'Approved' | 'Rejected';
  applied_date: string;
  notes?: string;
}

export interface FarmRecord {
  id: string;
  user_id: string;
  name: string;
  area_acres: number;
  soil_type: string;
  irrigation_source: string;
  location: string;
}

export interface FarmCrop {
  id: string;
  farm_id: string;
  crop_name: string;
  variety: string;
  sowing_date: string;
  stage: 'Sowing' | 'Vegetative' | 'Flowering' | 'Maturity' | 'Harvested';
  area_acres: number;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type: 'booking' | 'system' | 'scheme' | 'market';
  read: boolean;
  created_at: string;
}
