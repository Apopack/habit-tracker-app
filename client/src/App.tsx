import { useState } from "react";
import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { useUserProfile, useBookings, useNotifications } from "@/lib/store";
import { AnimatePresence, motion } from "framer-motion";

import Onboarding from "@/pages/Onboarding";
import Dashboard from "@/pages/Dashboard";
import Wayfinding from "@/pages/Wayfinding";
import Explore from "@/pages/Explore";
import MyPlan from "@/pages/MyPlan";
import Account from "@/pages/Account";
import RestaurantDetail from "@/pages/RestaurantDetail";
import StoreDetail from "@/pages/StoreDetail";
import WellnessDetail from "@/pages/WellnessDetail";
import BottomNav from "@/components/layout/BottomNav";
import NotFound from "@/pages/not-found";

import {
  LayoutDashboard,
  Map,
  Compass,
  CalendarCheck,
  User,
} from "lucide-react";

function AppContent() {
  const [location] = useLocation();
  const { profile, setProfile, resetProfile } = useUserProfile();
  const { bookings, addBooking } = useBookings();
  const { notifications, setNotifications, markRead, unreadCount } = useNotifications();

  // Show onboarding if not completed
  if (!profile.onboardingComplete) {
    return <Onboarding profile={profile} setProfile={setProfile} />;
  }

  const isDetailPage = location.startsWith("/restaurant/") || location.startsWith("/store/") || location.startsWith("/wellness/");

  return (
    <div className="min-h-screen bg-background flex flex-col max-w-md mx-auto relative">
      <div className="flex-1 pb-20 overflow-y-auto">
        <Switch>
          <Route path="/">
            <Dashboard
              profile={profile}
              bookings={bookings}
              notifications={notifications}
              unreadCount={unreadCount}
              markRead={markRead}
            />
          </Route>
          <Route path="/wayfinding">
            <Wayfinding />
          </Route>
          <Route path="/explore">
            <Explore profile={profile} addBooking={addBooking} />
          </Route>
          <Route path="/plan">
            <MyPlan profile={profile} bookings={bookings} addBooking={addBooking} />
          </Route>
          <Route path="/account">
            <Account profile={profile} setProfile={setProfile} resetProfile={resetProfile} />
          </Route>
          <Route path="/restaurant/:id">
            {(params) => <RestaurantDetail id={params.id} addBooking={addBooking} />}
          </Route>
          <Route path="/store/:id">
            {(params) => <StoreDetail id={params.id} />}
          </Route>
          <Route path="/wellness/:id">
            {(params) => <WellnessDetail id={params.id} addBooking={addBooking} />}
          </Route>
          <Route component={NotFound} />
        </Switch>
      </div>

      {!isDetailPage && <BottomNav currentPath={location} unreadCount={unreadCount} />}
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppContent />
      <Toaster />
    </QueryClientProvider>
  );
}

export default App;
