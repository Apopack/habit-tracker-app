import { useState } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import type { UserProfile, Booking } from "@shared/schema";
import { restaurants, stores, wellnessServices, entertainment } from "@shared/mockData";
import {
  Search, UtensilsCrossed, ShoppingBag, Sparkles, Gamepad2, Star, Clock,
  MapPin, ChevronRight, Heart, Flame, Tag, Camera, Filter,
} from "lucide-react";

type Tab = "dining" | "retail" | "wellness" | "entertainment";

const tabs: { id: Tab; label: string; icon: React.ReactNode }[] = [
  { id: "dining", label: "Dining", icon: <UtensilsCrossed size={16} /> },
  { id: "retail", label: "Shopping", icon: <ShoppingBag size={16} /> },
  { id: "wellness", label: "Wellness", icon: <Sparkles size={16} /> },
  { id: "entertainment", label: "Activities", icon: <Gamepad2 size={16} /> },
];

function PriceLevel({ level }: { level: number }) {
  return (
    <span className="text-xs text-gray-500">
      {"$".repeat(level)}
      <span className="text-gray-300">{"$".repeat(4 - level)}</span>
    </span>
  );
}

interface ExploreProps {
  profile: UserProfile;
  addBooking: (booking: Booking) => void;
}

export default function Explore({ profile, addBooking }: ExploreProps) {
  const [activeTab, setActiveTab] = useState<Tab>("dining");
  const [searchQuery, setSearchQuery] = useState("");
  const [diningFilter, setDiningFilter] = useState<string | null>(null);

  const diningFilters = ["All", "Local & Authentic", "Quick Bite", "Sit-Down", "Luxury", "Budget-Friendly"];

  return (
    <div className="px-4 pt-12 pb-4">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-gray-900 mb-1">Explore</h1>
        <p className="text-sm text-gray-500 mb-4">Discover Terminal 3</p>
      </motion.div>

      {/* Search */}
      <div className="relative mb-4">
        <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder="Search restaurants, shops, services..."
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
          className="w-full pl-10 pr-4 py-3 bg-gray-50 rounded-xl text-sm border border-gray-100 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/30"
        />
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-5">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium transition-all flex-1 justify-center ${
              activeTab === tab.id
                ? "bg-primary text-white shadow-sm"
                : "bg-gray-100 text-gray-600"
            }`}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <AnimatePresence mode="wait">
        {activeTab === "dining" && (
          <motion.div key="dining" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            {/* Dining filters */}
            <div className="flex gap-2 overflow-x-auto no-scrollbar mb-4">
              {diningFilters.map(f => (
                <button
                  key={f}
                  onClick={() => setDiningFilter(f === "All" ? null : f)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap ${
                    (f === "All" && !diningFilter) || diningFilter === f
                      ? "bg-gray-900 text-white"
                      : "bg-gray-100 text-gray-600"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>

            {/* Restaurant cards */}
            <div className="space-y-3">
              {restaurants
                .filter(r => !diningFilter || r.tags.includes(diningFilter))
                .filter(r => !searchQuery || r.name.toLowerCase().includes(searchQuery.toLowerCase()) || r.cuisine.toLowerCase().includes(searchQuery.toLowerCase()))
                .map((restaurant, i) => (
                  <Link key={restaurant.id} href={`/restaurant/${restaurant.id}`}>
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="bg-white rounded-2xl border border-gray-100 p-4 hover:shadow-md transition-shadow cursor-pointer"
                    >
                      <div className="flex gap-3">
                        {/* Placeholder image */}
                        <div className="w-20 h-20 rounded-xl bg-gradient-to-br from-orange-100 to-amber-50 flex items-center justify-center flex-shrink-0">
                          <UtensilsCrossed size={24} className="text-orange-300" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between">
                            <div>
                              <h3 className="font-semibold text-gray-900 text-sm">{restaurant.name}</h3>
                              <p className="text-xs text-gray-500">{restaurant.cuisine}</p>
                            </div>
                            {restaurant.isLocal && (
                              <span className="text-[10px] px-2 py-0.5 bg-green-50 text-green-600 rounded-full font-medium">Local</span>
                            )}
                          </div>
                          <div className="flex items-center gap-3 mt-2">
                            <div className="flex items-center gap-1">
                              <Star size={12} className="text-amber-400 fill-amber-400" />
                              <span className="text-xs font-medium">{restaurant.rating}</span>
                            </div>
                            <PriceLevel level={restaurant.priceLevel} />
                            <div className="flex items-center gap-1 text-xs text-gray-500">
                              <Clock size={11} />
                              {restaurant.waitTimeMinutes} min wait
                            </div>
                          </div>
                          <div className="flex items-center gap-1 text-xs text-gray-400 mt-1">
                            <MapPin size={11} />
                            {restaurant.distance} · {restaurant.gate}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  </Link>
                ))}
            </div>
          </motion.div>
        )}

        {activeTab === "retail" && (
          <motion.div key="retail" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="space-y-3">
              {stores
                .filter(s => !searchQuery || s.name.toLowerCase().includes(searchQuery.toLowerCase()))
                .map((store, i) => (
                  <Link key={store.id} href={`/store/${store.id}`}>
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="bg-white rounded-2xl border border-gray-100 p-4 hover:shadow-md transition-shadow cursor-pointer"
                    >
                      <div className="flex gap-3">
                        <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-purple-100 to-pink-50 flex items-center justify-center flex-shrink-0">
                          <ShoppingBag size={22} className="text-purple-300" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-start justify-between">
                            <h3 className="font-semibold text-gray-900 text-sm">{store.name}</h3>
                            {store.hasSpecialOffer && (
                              <span className="text-[10px] px-2 py-0.5 bg-red-50 text-red-500 rounded-full font-medium flex items-center gap-0.5">
                                <Tag size={9} /> Deal
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-gray-500">{store.category}</p>
                          {store.hasSpecialOffer && (
                            <p className="text-xs text-red-500 mt-1 font-medium">{store.specialOfferText}</p>
                          )}
                          <div className="flex items-center gap-2 mt-1.5">
                            <PriceLevel level={store.priceLevel} />
                            {store.isLocal && (
                              <span className="text-[10px] px-2 py-0.5 bg-green-50 text-green-600 rounded-full font-medium">Local</span>
                            )}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  </Link>
                ))}
            </div>
          </motion.div>
        )}

        {activeTab === "wellness" && (
          <motion.div key="wellness" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="space-y-3">
              {wellnessServices.map((service, i) => (
                <Link key={service.id} href={`/wellness/${service.id}`}>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="bg-white rounded-2xl border border-gray-100 p-4 hover:shadow-md transition-shadow cursor-pointer"
                  >
                    <div className="flex gap-3">
                      <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-green-100 to-emerald-50 flex items-center justify-center flex-shrink-0">
                        <Sparkles size={22} className="text-green-300" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 text-sm">{service.name}</h3>
                        <p className="text-xs text-gray-500 capitalize">{service.category} · {service.duration} min</p>
                        <div className="flex items-center gap-3 mt-2">
                          <div className="flex items-center gap-1">
                            <Star size={12} className="text-amber-400 fill-amber-400" />
                            <span className="text-xs font-medium">{service.rating}</span>
                          </div>
                          <span className="text-xs font-semibold text-gray-900">
                            {service.price === 0 ? "Free" : `$${service.price}`}
                          </span>
                        </div>
                        <div className="flex gap-1 mt-2">
                          {service.availableSlots.slice(0, 3).map(slot => (
                            <span key={slot} className="text-[10px] px-2 py-0.5 bg-green-50 text-green-600 rounded-full">{slot}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </Link>
              ))}
            </div>
          </motion.div>
        )}

        {activeTab === "entertainment" && (
          <motion.div key="entertainment" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="space-y-3">
              {entertainment.map((item, i) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="bg-white rounded-2xl border border-gray-100 p-4"
                >
                  <div className="flex gap-3">
                    <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-red-100 to-rose-50 flex items-center justify-center flex-shrink-0">
                      {item.isPhotoSpot ? <Camera size={22} className="text-red-300" /> : <Gamepad2 size={22} className="text-red-300" />}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between">
                        <h3 className="font-semibold text-gray-900 text-sm">{item.name}</h3>
                        {item.isPhotoSpot && (
                          <span className="text-[10px] px-2 py-0.5 bg-pink-50 text-pink-500 rounded-full font-medium flex items-center gap-0.5">
                            <Camera size={9} /> Photo Spot
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-gray-500 mt-0.5 line-clamp-2">{item.description}</p>
                      <div className="flex items-center gap-3 mt-2">
                        <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${
                          item.isFree ? "bg-green-50 text-green-600" : "bg-blue-50 text-blue-600"
                        }`}>
                          {item.isFree ? "Free" : "Ticketed"}
                        </span>
                        <span className="text-xs text-gray-400 flex items-center gap-1">
                          <Flame size={11} />
                          {item.currentVisitors} visitors now
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
