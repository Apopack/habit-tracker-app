import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { UserProfile, Booking } from "@shared/schema";
import { journeyTemplates } from "@shared/mockData";
import {
  CalendarCheck, Clock, ChevronRight, Plane, UtensilsCrossed, ShoppingBag,
  Sparkles, Camera, Shield, Coffee, Heart, Gamepad2, Check, Play, MapPin,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

const iconMap: Record<string, React.ReactNode> = {
  Shield: <Shield size={16} />,
  UtensilsCrossed: <UtensilsCrossed size={16} />,
  ShoppingBag: <ShoppingBag size={16} />,
  Camera: <Camera size={16} />,
  Coffee: <Coffee size={16} />,
  Plane: <Plane size={16} />,
  Sparkles: <Sparkles size={16} />,
  Heart: <Heart size={16} />,
  Gamepad2: <Gamepad2 size={16} />,
};

const typeColors: Record<string, string> = {
  transit: "bg-gray-100 text-gray-600",
  dining: "bg-orange-100 text-orange-600",
  retail: "bg-purple-100 text-purple-600",
  entertainment: "bg-red-100 text-red-600",
  wellness: "bg-green-100 text-green-600",
  flight: "bg-blue-100 text-blue-600",
};

interface MyPlanProps {
  profile: UserProfile;
  bookings: Booking[];
  addBooking: (booking: Booking) => void;
}

export default function MyPlan({ profile, bookings, addBooking }: MyPlanProps) {
  const [activeTemplate, setActiveTemplate] = useState<string | null>(null);
  const [activatedPlan, setActivatedPlan] = useState<string | null>(null);
  const { toast } = useToast();

  const selectedTemplate = journeyTemplates.find(t => t.id === activeTemplate);

  const activatePlan = (templateId: string) => {
    setActivatedPlan(templateId);
    toast({
      title: "Plan Activated!",
      description: "Your personalized itinerary is ready. We'll send you timely reminders.",
    });
  };

  return (
    <div className="px-4 pt-12 pb-4">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-gray-900 mb-1">My Plan</h1>
        <p className="text-sm text-gray-500 mb-4">Your personalized journey · 2h 31m available</p>
      </motion.div>

      {/* Active bookings */}
      {bookings.length > 0 && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
          <h2 className="text-sm font-semibold text-gray-700 mb-3 uppercase tracking-wide">Your Bookings</h2>
          {bookings.map(b => (
            <div key={b.id} className="bg-white rounded-2xl border border-gray-100 p-4 flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <Check size={18} className="text-primary" />
              </div>
              <div className="flex-1">
                <div className="font-medium text-sm">{b.itemName}</div>
                <div className="text-xs text-gray-500">{b.time} · {b.location}</div>
              </div>
              <span className="text-[10px] px-2 py-0.5 bg-green-50 text-green-600 rounded-full font-medium">
                {b.status}
              </span>
            </div>
          ))}
        </motion.div>
      )}

      {/* Activated plan timeline */}
      {activatedPlan && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">Active Itinerary</h2>
            <button onClick={() => setActivatedPlan(null)} className="text-xs text-red-500 font-medium">
              Clear Plan
            </button>
          </div>
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-5 top-0 bottom-0 w-0.5 bg-gray-100" />

            {journeyTemplates.find(t => t.id === activatedPlan)?.items.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="relative flex items-start gap-4 mb-4"
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center z-10 ${typeColors[item.type]}`}>
                  {iconMap[item.icon] || <MapPin size={16} />}
                </div>
                <div className="flex-1 bg-white rounded-2xl border border-gray-100 p-3">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[10px] font-semibold text-primary bg-primary/10 px-2 py-0.5 rounded-full">
                      {item.time} — {item.endTime}
                    </span>
                  </div>
                  <div className="font-semibold text-sm text-gray-900">{item.title}</div>
                  <div className="text-xs text-gray-500 mt-0.5">{item.description}</div>
                  {item.location && (
                    <div className="text-[10px] text-gray-400 mt-1 flex items-center gap-1">
                      <MapPin size={9} /> {item.location}
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Journey templates */}
      {!activatedPlan && (
        <>
          <h2 className="text-sm font-semibold text-gray-700 mb-3 uppercase tracking-wide">Recommended Plans</h2>

          <div className="space-y-3">
            {journeyTemplates.map((template, i) => (
              <motion.div
                key={template.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <button
                  onClick={() => setActiveTemplate(activeTemplate === template.id ? null : template.id)}
                  className="w-full bg-white rounded-2xl border border-gray-100 p-4 text-left hover:shadow-md transition-shadow"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900">{template.name}</h3>
                      <p className="text-xs text-gray-500 mt-0.5">{template.description}</p>
                      <div className="flex items-center gap-3 mt-2">
                        <span className="text-xs text-gray-400 flex items-center gap-1">
                          <Clock size={12} /> {template.duration}
                        </span>
                        <span className="text-xs text-gray-400">
                          {template.items.length} stops
                        </span>
                      </div>
                      <div className="flex gap-1 mt-2">
                        {template.tags.map(tag => (
                          <span key={tag} className="text-[10px] px-2 py-0.5 bg-gray-100 text-gray-500 rounded-full">{tag}</span>
                        ))}
                      </div>
                    </div>
                    <ChevronRight size={20} className={`text-gray-400 transition-transform ${activeTemplate === template.id ? "rotate-90" : ""}`} />
                  </div>
                </button>

                {/* Expanded template detail */}
                <AnimatePresence>
                  {activeTemplate === template.id && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="bg-gray-50 rounded-b-2xl p-4 border border-t-0 border-gray-100 -mt-2">
                        {template.items.map((item, j) => (
                          <div key={item.id} className="flex items-start gap-3 mb-3 last:mb-0">
                            <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${typeColors[item.type]}`}>
                              {iconMap[item.icon] || <MapPin size={14} />}
                            </div>
                            <div>
                              <div className="text-xs font-medium text-primary">{item.time} — {item.endTime}</div>
                              <div className="text-sm font-medium text-gray-900">{item.title}</div>
                              <div className="text-xs text-gray-500">{item.description}</div>
                            </div>
                          </div>
                        ))}
                        <Button
                          onClick={() => activatePlan(template.id)}
                          className="w-full mt-3 rounded-xl h-10"
                        >
                          <Play size={14} className="mr-2" />
                          Activate This Plan
                        </Button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
