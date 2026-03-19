import { useState, useEffect, useCallback } from "react";
import type { UserProfile, PersonaType, Booking, AppNotification } from "@shared/schema";

const STORAGE_KEY = "nexus_user_profile";
const BOOKINGS_KEY = "nexus_bookings";
const NOTIFICATIONS_KEY = "nexus_notifications";

function getStoredProfile(): UserProfile | null {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : null;
  } catch {
    return null;
  }
}

function saveProfile(profile: UserProfile) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
}

const defaultProfile: UserProfile = {
  id: "user-001",
  name: "Traveler",
  email: "",
  persona: "experientialist",
  interests: [],
  dietaryRestrictions: [],
  mobilityNeeds: [],
  language: "en",
  loyaltyTier: "silver",
  loyaltyPoints: 2450,
  onboardingComplete: false,
};

export function useUserProfile() {
  const [profile, setProfileState] = useState<UserProfile>(() => {
    return getStoredProfile() || defaultProfile;
  });

  const setProfile = useCallback((updates: Partial<UserProfile>) => {
    setProfileState(prev => {
      const updated = { ...prev, ...updates };
      saveProfile(updated);
      return updated;
    });
  }, []);

  const resetProfile = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setProfileState(defaultProfile);
  }, []);

  return { profile, setProfile, resetProfile };
}

export function useBookings() {
  const [bookings, setBookings] = useState<Booking[]>(() => {
    try {
      const stored = localStorage.getItem(BOOKINGS_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const addBooking = useCallback((booking: Booking) => {
    setBookings(prev => {
      const updated = [...prev, booking];
      localStorage.setItem(BOOKINGS_KEY, JSON.stringify(updated));
      return updated;
    });
  }, []);

  return { bookings, addBooking };
}

export function useNotifications() {
  const [notifications, setNotifications] = useState<AppNotification[]>(() => {
    try {
      const stored = localStorage.getItem(NOTIFICATIONS_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const markRead = useCallback((id: string) => {
    setNotifications(prev => {
      const updated = prev.map(n => n.id === id ? { ...n, read: true } : n);
      localStorage.setItem(NOTIFICATIONS_KEY, JSON.stringify(updated));
      return updated;
    });
  }, []);

  const unreadCount = notifications.filter(n => !n.read).length;

  return { notifications, setNotifications, markRead, unreadCount };
}
