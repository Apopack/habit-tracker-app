import { Link } from "wouter";
import { motion } from "framer-motion";
import type { UserProfile, Booking, AppNotification } from "@shared/schema";
import {
  Plane, Bell, ChevronRight, Shield, Navigation, Compass,
  UtensilsCrossed, Sparkles, CalendarCheck, Timer, CheckCircle2,
} from "lucide-react";
import { sampleFlight, securityCheckpoints } from "@shared/mockData";
import { Badge } from "@/components/ui/badge";

interface DashboardProps {
  profile: UserProfile;
  bookings: Booking[];
  notifications: AppNotification[];
  unreadCount: number;
  markRead: (id: string) => void;
}

export default function Dashboard({ profile, bookings, unreadCount }: DashboardProps) {
  const flight = sampleFlight;
  const checkpoints = securityCheckpoints;

  return (
    <div className="px-4 pt-12 pb-4">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between mb-6"
      >
        <div>
          <p className="text-sm text-gray-500">Welcome back</p>
          <h1 className="text-2xl font-bold text-gray-900">
            {profile.name === "Traveler" ? "Hey there!" : `Hey, ${profile.name}!`}
          </h1>
        </div>
        <Link href="/account">
          <button className="relative w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
            <Bell size={20} className="text-primary" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </button>
        </Link>
      </motion.div>

      {/* Flight Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-gradient-to-br from-[#1a365d] to-[#2E75B6] rounded-3xl p-5 mb-4 text-white shadow-xl shadow-blue-900/20"
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Plane size={16} />
            <span className="text-sm font-medium opacity-90">{flight.flightNumber} · {flight.airline}</span>
          </div>
          <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${
            flight.status === "on-time" ? "bg-green-400/20 text-green-200" : "bg-red-400/20 text-red-200"
          }`}>
            <span className={`inline-block w-1.5 h-1.5 rounded-full mr-1.5 ${
              flight.status === "on-time" ? "bg-green-400" : "bg-red-400"
            }`} />
            {flight.status === "on-time" ? "On Time" : flight.status}
          </span>
        </div>

        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="text-3xl font-bold">{flight.origin.code}</div>
            <div className="text-xs text-white/60">{flight.origin.city}</div>
          </div>
          <div className="flex-1 flex items-center justify-center px-4">
            <div className="w-full flex items-center gap-1">
              <div className="w-2 h-2 rounded-full bg-white/50" />
              <div className="flex-1 border-t border-dashed border-white/30" />
              <Plane size={16} className="text-white/80" />
              <div className="flex-1 border-t border-dashed border-white/30" />
              <div className="w-2 h-2 rounded-full bg-white/50" />
            </div>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold">{flight.destination.code}</div>
            <div className="text-xs text-white/60">{flight.destination.city}</div>
          </div>
        </div>

        <div className="flex items-center justify-between text-sm">
          <div>
            <div className="text-white/60 text-xs">Departure</div>
            <div className="font-semibold">3:00 PM</div>
          </div>
          <div className="text-center">
            <div className="text-white/60 text-xs">Gate</div>
            <div className="font-semibold">{flight.gate}</div>
          </div>
          <div className="text-right">
            <div className="text-white/60 text-xs">Terminal</div>
            <div className="font-semibold">{flight.terminal.replace("Terminal ", "T")}</div>
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2 text-white/80">
            <Timer size={14} />
            <span className="text-sm">2h 31m until departure</span>
          </div>
          <Link href="/wayfinding">
            <button className="text-xs font-medium text-white/90 flex items-center gap-1 bg-white/10 px-3 py-1.5 rounded-full">
              <Navigation size={12} />
              Find Gate
            </button>
          </Link>
        </div>
      </motion.div>

      {/* Security Wait Times */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="flex gap-3 mb-6 overflow-x-auto no-scrollbar"
      >
        {checkpoints.map(cp => (
          <div key={cp.id} className="flex-shrink-0 bg-white rounded-2xl border border-gray-100 p-3 min-w-[140px]">
            <div className="flex items-center gap-2 mb-2">
              <Shield size={14} className="text-gray-400" />
              <span className="text-xs text-gray-500">{cp.name}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className={`w-2 h-2 rounded-full ${
                cp.waitTimeMinutes <= 10 ? "bg-green-500" : cp.waitTimeMinutes <= 20 ? "bg-amber-500" : "bg-red-500"
              }`} />
              <span className="text-lg font-bold text-gray-900">{cp.waitTimeMinutes} min</span>
            </div>
          </div>
        ))}
      </motion.div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mb-6"
      >
        <h2 className="text-lg font-bold text-gray-900 mb-3">Quick Actions</h2>
        <div className="grid grid-cols-2 gap-3">
          {[
            { href: "/wayfinding", icon: Navigation, label: "Find Gate", desc: "Get walking directions", color: "bg-blue-50 text-blue-600" },
            { href: "/explore", icon: Compass, label: "Explore Terminal", desc: "Discover what's nearby", color: "bg-purple-50 text-purple-600" },
            { href: "/explore", icon: UtensilsCrossed, label: "Get Food", desc: "Restaurants & cafés", color: "bg-orange-50 text-orange-600" },
            { href: "/plan", icon: CalendarCheck, label: "My Itinerary", desc: "Your personalized plan", color: "bg-green-50 text-green-600" },
          ].map(({ href, icon: Icon, label, desc, color }) => (
            <Link key={label} href={href}>
              <motion.div
                whileTap={{ scale: 0.97 }}
                className="bg-white rounded-2xl border border-gray-100 p-4 hover:shadow-md transition-shadow cursor-pointer"
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${color} mb-3`}>
                  <Icon size={20} />
                </div>
                <div className="font-semibold text-gray-900 text-sm">{label}</div>
                <div className="text-xs text-gray-500 mt-0.5">{desc}</div>
              </motion.div>
            </Link>
          ))}
        </div>
      </motion.div>

      {/* Upcoming Bookings */}
      {bookings.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-6"
        >
          <h2 className="text-lg font-bold text-gray-900 mb-3">Upcoming</h2>
          {bookings.map(booking => (
            <div key={booking.id} className="bg-white rounded-2xl border border-gray-100 p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <CheckCircle2 size={20} className="text-primary" />
              </div>
              <div className="flex-1">
                <div className="font-medium text-sm text-gray-900">{booking.itemName}</div>
                <div className="text-xs text-gray-500">{booking.time} · {booking.location}</div>
              </div>
              <Badge variant="secondary" className="text-xs">{booking.status}</Badge>
            </div>
          ))}
        </motion.div>
      )}

      {/* Personalized Recommendation */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-2xl p-4 border border-amber-100"
      >
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 rounded-lg bg-amber-100 flex items-center justify-center flex-shrink-0">
            <Sparkles size={16} className="text-amber-600" />
          </div>
          <div>
            <div className="font-semibold text-sm text-gray-900 mb-1">Recommended for you</div>
            <p className="text-xs text-gray-600 leading-relaxed">
              You have 2h 31m before departure. Try the award-winning Hainanese Chicken Rice at Changi Hawker Street — just 3 min from your gate!
            </p>
            <Link href="/explore">
              <button className="text-xs font-semibold text-primary mt-2 flex items-center gap-1">
                Explore Dining <ChevronRight size={14} />
              </button>
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
