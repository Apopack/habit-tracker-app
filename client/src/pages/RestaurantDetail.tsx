import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import { restaurants } from "@shared/mockData";
import type { Booking } from "@shared/schema";
import {
  ArrowLeft, Star, Clock, MapPin, UtensilsCrossed, Users, ChevronRight,
  Leaf, AlertTriangle, Heart, Share2, Navigation, BookOpen,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

interface Props {
  id: string;
  addBooking: (booking: Booking) => void;
}

function PriceLevel({ level }: { level: number }) {
  return (
    <span className="text-sm">
      {"$".repeat(level)}
      <span className="text-gray-300">{"$".repeat(4 - level)}</span>
    </span>
  );
}

export default function RestaurantDetail({ id, addBooking }: Props) {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const restaurant = restaurants.find(r => r.id === id);

  if (!restaurant) {
    return (
      <div className="px-4 pt-12 text-center">
        <p className="text-gray-500">Restaurant not found</p>
        <Link href="/explore"><button className="text-primary text-sm mt-2">Back to Explore</button></Link>
      </div>
    );
  }

  const handleBook = () => {
    addBooking({
      id: `b-${Date.now()}`,
      type: "dining",
      itemName: restaurant.name,
      time: "12:30 PM",
      status: "confirmed",
      location: restaurant.gate,
    });
    toast({
      title: "Table Reserved!",
      description: `Your table at ${restaurant.name} is confirmed for 12:30 PM.`,
    });
  };

  return (
    <div className="pb-6">
      {/* Hero */}
      <div className="relative h-48 bg-gradient-to-br from-orange-200 to-amber-100 flex items-center justify-center">
        <UtensilsCrossed size={48} className="text-orange-400/50" />
        <button onClick={() => setLocation("/explore")} className="absolute top-12 left-4 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center shadow-sm">
          <ArrowLeft size={20} />
        </button>
        <div className="absolute top-12 right-4 flex gap-2">
          <button className="w-10 h-10 bg-white/90 rounded-full flex items-center justify-center shadow-sm">
            <Heart size={18} className="text-gray-600" />
          </button>
          <button className="w-10 h-10 bg-white/90 rounded-full flex items-center justify-center shadow-sm">
            <Share2 size={18} className="text-gray-600" />
          </button>
        </div>
        {restaurant.isLocal && (
          <div className="absolute bottom-3 left-4 px-3 py-1 bg-green-500 text-white text-xs font-semibold rounded-full flex items-center gap-1">
            <Leaf size={12} /> Local & Authentic
          </div>
        )}
      </div>

      <div className="px-4 -mt-4">
        {/* Info Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl p-5 shadow-lg border border-gray-100 mb-4"
        >
          <h1 className="text-xl font-bold text-gray-900 mb-1">{restaurant.name}</h1>
          <p className="text-sm text-gray-500 mb-3">{restaurant.cuisine}</p>

          <div className="flex items-center gap-4 mb-4">
            <div className="flex items-center gap-1">
              <Star size={14} className="text-amber-400 fill-amber-400" />
              <span className="text-sm font-semibold">{restaurant.rating}</span>
              <span className="text-xs text-gray-400">({restaurant.reviewCount})</span>
            </div>
            <PriceLevel level={restaurant.priceLevel} />
            <div className="flex items-center gap-1 text-sm text-gray-500">
              <Clock size={13} />
              <span>{restaurant.waitTimeMinutes} min wait</span>
            </div>
          </div>

          <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
            <MapPin size={14} />
            <span>{restaurant.gate} · {restaurant.terminal} · {restaurant.distance}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Clock size={14} />
            <span>{restaurant.hours}</span>
          </div>

          <p className="text-sm text-gray-600 mt-4 leading-relaxed">{restaurant.description}</p>

          {restaurant.chefStory && (
            <div className="mt-4 p-3 bg-amber-50 rounded-xl border border-amber-100">
              <div className="flex items-center gap-2 mb-1">
                <BookOpen size={14} className="text-amber-600" />
                <span className="text-xs font-semibold text-amber-700">The Story</span>
              </div>
              <p className="text-xs text-amber-800/80 leading-relaxed">{restaurant.chefStory}</p>
            </div>
          )}
        </motion.div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {restaurant.tags.map(tag => (
            <span key={tag} className="text-xs px-3 py-1 bg-gray-100 text-gray-600 rounded-full">{tag}</span>
          ))}
        </div>

        {/* Menu */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-4"
        >
          <h2 className="text-lg font-bold text-gray-900 mb-3">Popular Items</h2>
          <div className="space-y-3">
            {restaurant.menu.map(item => (
              <div key={item.id} className="bg-white rounded-2xl border border-gray-100 p-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold text-sm text-gray-900">{item.name}</h3>
                      {item.isPopular && (
                        <span className="text-[10px] px-1.5 py-0.5 bg-red-50 text-red-500 rounded-full font-medium">Popular</span>
                      )}
                    </div>
                    <p className="text-xs text-gray-500 mt-0.5">{item.description}</p>
                    {item.dietary.length > 0 && (
                      <div className="flex gap-1 mt-1.5">
                        {item.dietary.map(d => (
                          <span key={d} className="text-[9px] px-1.5 py-0.5 bg-green-50 text-green-600 rounded-full">{d}</span>
                        ))}
                      </div>
                    )}
                  </div>
                  <span className="text-sm font-bold text-gray-900">${item.price}</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Journey Integration */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-blue-50 rounded-2xl p-4 border border-blue-100 mb-4"
        >
          <div className="flex items-center gap-2 mb-2">
            <Clock size={14} className="text-blue-600" />
            <span className="text-sm font-semibold text-blue-800">Time Check</span>
          </div>
          <p className="text-xs text-blue-700 leading-relaxed">
            You have 2h 31m until departure. With a {restaurant.waitTimeMinutes} min wait + ~25 min for dining,
            you'll have plenty of time to enjoy and return to Gate B47 ({restaurant.distance}).
          </p>
        </motion.div>

        {/* Actions */}
        <div className="flex gap-3">
          <Button
            onClick={handleBook}
            className="flex-1 h-12 rounded-2xl text-sm font-semibold shadow-lg shadow-primary/25"
          >
            Reserve Table
          </Button>
          <Link href="/wayfinding">
            <Button variant="outline" className="h-12 rounded-2xl px-4">
              <Navigation size={16} />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
