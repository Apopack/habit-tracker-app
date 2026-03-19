import { useState } from "react";
import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import { wellnessServices } from "@shared/mockData";
import type { Booking } from "@shared/schema";
import {
  ArrowLeft, Star, Clock, MapPin, Sparkles, Heart, Share2,
  Navigation, Check,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

interface Props {
  id: string;
  addBooking: (booking: Booking) => void;
}

export default function WellnessDetail({ id, addBooking }: Props) {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const service = wellnessServices.find(w => w.id === id);

  if (!service) {
    return (
      <div className="px-4 pt-12 text-center">
        <p className="text-gray-500">Service not found</p>
        <Link href="/explore"><button className="text-primary text-sm mt-2">Back to Explore</button></Link>
      </div>
    );
  }

  const handleBook = () => {
    if (!selectedSlot) return;
    addBooking({
      id: `b-${Date.now()}`,
      type: "wellness",
      itemName: `${service.name} — ${service.duration}min`,
      time: selectedSlot,
      status: "confirmed",
      location: service.terminal,
    });
    toast({
      title: "Booking Confirmed!",
      description: `${service.name} at ${selectedSlot}. We'll remind you 5 min before.`,
    });
    setLocation("/plan");
  };

  return (
    <div className="pb-6">
      {/* Hero */}
      <div className="relative h-48 bg-gradient-to-br from-green-200 to-emerald-100 flex items-center justify-center">
        <Sparkles size={48} className="text-green-400/50" />
        <button onClick={() => setLocation("/explore")} className="absolute top-12 left-4 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center shadow-sm">
          <ArrowLeft size={20} />
        </button>
        <div className="absolute top-12 right-4 flex gap-2">
          <button className="w-10 h-10 bg-white/90 rounded-full flex items-center justify-center shadow-sm">
            <Heart size={18} className="text-gray-600" />
          </button>
        </div>
      </div>

      <div className="px-4 -mt-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl p-5 shadow-lg border border-gray-100 mb-4"
        >
          <h1 className="text-xl font-bold text-gray-900 mb-1">{service.name}</h1>
          <p className="text-sm text-gray-500 capitalize mb-3">{service.category}</p>

          <div className="flex items-center gap-4 mb-4">
            <div className="flex items-center gap-1">
              <Star size={14} className="text-amber-400 fill-amber-400" />
              <span className="text-sm font-semibold">{service.rating}</span>
              <span className="text-xs text-gray-400">({service.reviewCount})</span>
            </div>
            <div className="flex items-center gap-1 text-sm text-gray-500">
              <Clock size={13} />
              <span>{service.duration} min</span>
            </div>
            <span className="text-sm font-bold text-gray-900">
              {service.price === 0 ? "Free" : `$${service.price}`}
            </span>
          </div>

          <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
            <MapPin size={14} />
            <span>{service.terminal}</span>
          </div>

          <p className="text-sm text-gray-600 mt-3 leading-relaxed">{service.description}</p>
        </motion.div>

        {/* Time Slots */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-4"
        >
          <h2 className="text-lg font-bold text-gray-900 mb-3">Available Slots</h2>
          <div className="flex flex-wrap gap-2">
            {service.availableSlots.map(slot => (
              <button
                key={slot}
                onClick={() => setSelectedSlot(slot)}
                className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  selectedSlot === slot
                    ? "bg-primary text-white shadow-md"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {slot}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {service.tags.map(tag => (
            <span key={tag} className="text-xs px-3 py-1 bg-gray-100 text-gray-600 rounded-full">{tag}</span>
          ))}
        </div>

        {/* Book */}
        <div className="flex gap-3">
          <Button
            onClick={handleBook}
            disabled={!selectedSlot}
            className="flex-1 h-12 rounded-2xl text-sm font-semibold shadow-lg shadow-primary/25"
          >
            {selectedSlot ? (
              <>
                <Check size={16} className="mr-2" />
                Book for {selectedSlot}
              </>
            ) : (
              "Select a Time Slot"
            )}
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
