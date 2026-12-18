import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  DEMO_BOOKINGS,
  DEMO_CROPS,
  DEMO_EQUIPMENT,
  DEMO_MARKET_PRICES,
  DEMO_NOTIFICATIONS,
  DEMO_SCHEMES,
} from '../data/demoData';
import {
  BookingStatus,
  CropGuide,
  EquipmentBooking,
  EquipmentItem,
  EquipmentReview,
  FarmCrop,
  FarmRecord,
  GovernmentScheme,
  MarketPrice,
  NotificationItem,
  SchemeApplication,
} from '../types';

interface DataContextValue {
  equipment: EquipmentItem[];
  bookings: EquipmentBooking[];
  reviews: EquipmentReview[];
  crops: CropGuide[];
  marketPrices: MarketPrice[];
  schemes: GovernmentScheme[];
  schemeApplications: SchemeApplication[];
  farms: FarmRecord[];
  farmCrops: FarmCrop[];
  notifications: NotificationItem[];
  addEquipment: (item: Omit<EquipmentItem, 'id' | 'created_at' | 'rating' | 'review_count' | 'verified'>) => EquipmentItem;
  updateEquipment: (id: string, updates: Partial<EquipmentItem>) => void;
  deleteEquipment: (id: string) => void;
  createBooking: (payload: {
    equipment_id: string;
    farmer_id: string;
    farmer_name: string;
    start_date: string;
    end_date: string;
    notes?: string;
  }) => { ok: boolean; error?: string; booking?: EquipmentBooking };
  updateBookingStatus: (bookingId: string, status: BookingStatus) => void;
  addReview: (review: Omit<EquipmentReview, 'id' | 'created_at'>) => void;
  toggleFavoriteCrop: (cropId: string) => void;
  applyToScheme: (scheme: GovernmentScheme, userId: string) => void;
  addFarm: (farm: Omit<FarmRecord, 'id'>) => void;
  addFarmCrop: (crop: Omit<FarmCrop, 'id'>) => void;
  markNotificationRead: (id: string) => void;
}

const DataContext = createContext<DataContextValue | undefined>(undefined);

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [equipment, setEquipment] = useState<EquipmentItem[]>(() => {
    const saved = localStorage.getItem('nayora_equipment_v2');
    return saved ? JSON.parse(saved) : DEMO_EQUIPMENT;
  });

  const [bookings, setBookings] = useState<EquipmentBooking[]>(() => {
    const saved = localStorage.getItem('nayora_bookings');
    return saved ? JSON.parse(saved) : DEMO_BOOKINGS;
  });

  const [reviews, setReviews] = useState<EquipmentReview[]>(() => {
    const saved = localStorage.getItem('nayora_reviews');
    return saved ? JSON.parse(saved) : [];
  });

  const [crops, setCrops] = useState<CropGuide[]>(DEMO_CROPS);
  const [marketPrices] = useState<MarketPrice[]>(DEMO_MARKET_PRICES);
  const [schemes] = useState<GovernmentScheme[]>(DEMO_SCHEMES);

  const [schemeApplications, setSchemeApplications] = useState<SchemeApplication[]>(() => {
    const saved = localStorage.getItem('nayora_scheme_apps');
    return saved ? JSON.parse(saved) : [];
  });

  const [farms, setFarms] = useState<FarmRecord[]>(() => {
    const saved = localStorage.getItem('nayora_farms');
    return saved
      ? JSON.parse(saved)
      : [
          {
            id: 'farm-1',
            user_id: 'demo-farmer-1',
            name: 'Pollachi North Plot',
            area_acres: 4.5,
            soil_type: 'Red Loam',
            irrigation_source: 'Borewell + Drip',
            location: 'Pollachi, Coimbatore',
          },
        ];
  });

  const [farmCrops, setFarmCrops] = useState<FarmCrop[]>(() => {
    const saved = localStorage.getItem('nayora_farm_crops');
    return saved
      ? JSON.parse(saved)
      : [
          {
            id: 'fc-1',
            farm_id: 'farm-1',
            crop_name: 'Paddy (ADT-45)',
            variety: 'ADT-45',
            sowing_date: '2026-10-15',
            stage: 'Flowering',
            area_acres: 2.5,
          },
          {
            id: 'fc-2',
            farm_id: 'farm-1',
            crop_name: 'Tomato (Hybrid)',
            variety: 'Arka Rakshak',
            sowing_date: '2026-11-10',
            stage: 'Vegetative',
            area_acres: 2.0,
          },
        ];
  });

  const [notifications, setNotifications] = useState<NotificationItem[]>(DEMO_NOTIFICATIONS);

  useEffect(() => {
    localStorage.setItem('nayora_equipment_v2', JSON.stringify(equipment));
  }, [equipment]);

  useEffect(() => {
    localStorage.setItem('nayora_bookings', JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    localStorage.setItem('nayora_reviews', JSON.stringify(reviews));
  }, [reviews]);

  useEffect(() => {
    localStorage.setItem('nayora_scheme_apps', JSON.stringify(schemeApplications));
  }, [schemeApplications]);

  useEffect(() => {
    localStorage.setItem('nayora_farms', JSON.stringify(farms));
  }, [farms]);

  useEffect(() => {
    localStorage.setItem('nayora_farm_crops', JSON.stringify(farmCrops));
  }, [farmCrops]);

  const addEquipment: DataContextValue['addEquipment'] = (item) => {
    const newItem: EquipmentItem = {
      ...item,
      id: `eq-${Date.now()}`,
      verified: false,
      rating: 0,
      review_count: 0,
      created_at: new Date().toISOString(),
    };
    setEquipment((prev) => [newItem, ...prev]);
    return newItem;
  };

  const updateEquipment = (id: string, updates: Partial<EquipmentItem>) => {
    setEquipment((prev) => prev.map((e) => (e.id === id ? { ...e, ...updates } : e)));
  };

  const deleteEquipment = (id: string) => {
    setEquipment((prev) => prev.filter((e) => e.id !== id));
  };

  const createBooking: DataContextValue['createBooking'] = ({
    equipment_id,
    farmer_id,
    farmer_name,
    start_date,
    end_date,
    notes,
  }) => {
    const item = equipment.find((e) => e.id === equipment_id);
    if (!item) return { ok: false, error: 'Equipment not found.' };
    if (item.owner_id === farmer_id) {
      return { ok: false, error: 'You cannot book your own equipment.' };
    }
    if (!item.available) {
      return { ok: false, error: 'This equipment is currently marked unavailable.' };
    }

    const start = new Date(start_date);
    const end = new Date(end_date);
    if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
      return { ok: false, error: 'Please select valid start and end dates.' };
    }
    if (end < start) {
      return { ok: false, error: 'End date cannot be earlier than start date.' };
    }

    // Check overlapping confirmed/active/pending bookings
    const hasConflict = bookings.some((b) => {
      if (b.equipment_id !== equipment_id) return false;
      if (b.status === 'REJECTED' || b.status === 'CANCELLED' || b.status === 'COMPLETED') {
        return false;
      }
      const bStart = new Date(b.start_date);
      const bEnd = new Date(b.end_date);
      return start <= bEnd && end >= bStart;
    });

    if (hasConflict) {
      return {
        ok: false,
        error: 'Selected dates overlap with an existing booking for this equipment.',
      };
    }

    const diffTime = Math.abs(end.getTime() - start.getTime());
    const total_days = Math.floor(diffTime / (1000 * 60 * 60 * 24)) + 1;
    const total_amount = total_days * item.price_per_day;

    const newBooking: EquipmentBooking = {
      id: `bk-${Date.now()}`,
      equipment_id: item.id,
      equipment_name: item.name,
      equipment_image: item.image_url,
      farmer_id,
      farmer_name,
      owner_id: item.owner_id,
      owner_name: item.owner_name,
      start_date,
      end_date,
      total_days,
      total_amount,
      status: 'PENDING',
      payment_status: 'UNPAID',
      notes,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    setBookings((prev) => [newBooking, ...prev]);
    setNotifications((prev) => [
      {
        id: `notif-${Date.now()}`,
        title: 'Booking Request Submitted',
        message: `Your request for ${item.name} (${start_date} to ${end_date}) is PENDING owner approval.`,
        type: 'booking',
        read: false,
        created_at: new Date().toISOString(),
      },
      ...prev,
    ]);

    return { ok: true, booking: newBooking };
  };

  const updateBookingStatus = (bookingId: string, status: BookingStatus) => {
    setBookings((prev) =>
      prev.map((b) =>
        b.id === bookingId ? { ...b, status, updated_at: new Date().toISOString() } : b
      )
    );
  };

  const addReview: DataContextValue['addReview'] = (review) => {
    const newReview: EquipmentReview = {
      ...review,
      id: `rev-${Date.now()}`,
      created_at: new Date().toISOString(),
    };
    setReviews((prev) => [newReview, ...prev]);
  };

  const toggleFavoriteCrop = (cropId: string) => {
    setCrops((prev) =>
      prev.map((c) => (c.id === cropId ? { ...c, is_favorite: !c.is_favorite } : c))
    );
  };

  const applyToScheme = (scheme: GovernmentScheme, userId: string) => {
    if (schemeApplications.some((a) => a.scheme_id === scheme.id && a.user_id === userId)) {
      return;
    }
    setSchemeApplications((prev) => [
      {
        id: `sa-${Date.now()}`,
        scheme_id: scheme.id,
        scheme_title: scheme.title,
        user_id: userId,
        status: 'Submitted',
        applied_date: new Date().toISOString().split('T')[0],
      },
      ...prev,
    ]);
  };

  const addFarm = (farm: Omit<FarmRecord, 'id'>) => {
    setFarms((prev) => [...prev, { ...farm, id: `farm-${Date.now()}` }]);
  };

  const addFarmCrop = (crop: Omit<FarmCrop, 'id'>) => {
    setFarmCrops((prev) => [...prev, { ...crop, id: `fc-${Date.now()}` }]);
  };

  const markNotificationRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  return (
    <DataContext.Provider
      value={{
        equipment,
        bookings,
        reviews,
        crops,
        marketPrices,
        schemes,
        schemeApplications,
        farms,
        farmCrops,
        notifications,
        addEquipment,
        updateEquipment,
        deleteEquipment,
        createBooking,
        updateBookingStatus,
        addReview,
        toggleFavoriteCrop,
        applyToScheme,
        addFarm,
        addFarmCrop,
        markNotificationRead,
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error('useData must be used within DataProvider');
  return ctx;
};
