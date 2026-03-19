import { useState } from "react";
import { motion } from "framer-motion";
import { mapPoints } from "@shared/mockData";
import { sampleFlight } from "@shared/mockData";
import {
  Navigation, MapPin, Search, Plane, Coffee, ShoppingBag, Sparkles,
  Shield, Zap, Bath, Gamepad2, ChevronDown, Clock, Footprints,
} from "lucide-react";

type FilterType = "all" | "gate" | "restaurant" | "store" | "wellness" | "entertainment" | "restroom" | "security" | "charging";

const filterOptions: { id: FilterType; label: string; icon: React.ReactNode }[] = [
  { id: "all", label: "All", icon: <MapPin size={14} /> },
  { id: "gate", label: "Gates", icon: <Plane size={14} /> },
  { id: "restaurant", label: "Dining", icon: <Coffee size={14} /> },
  { id: "store", label: "Shops", icon: <ShoppingBag size={14} /> },
  { id: "wellness", label: "Wellness", icon: <Sparkles size={14} /> },
  { id: "entertainment", label: "Fun", icon: <Gamepad2 size={14} /> },
  { id: "restroom", label: "Restrooms", icon: <Bath size={14} /> },
  { id: "security", label: "Security", icon: <Shield size={14} /> },
  { id: "charging", label: "Charging", icon: <Zap size={14} /> },
];

const pointColors: Record<string, string> = {
  gate: "#2E75B6",
  restaurant: "#E67E22",
  store: "#8E44AD",
  wellness: "#27AE60",
  entertainment: "#E74C3C",
  restroom: "#7F8C8D",
  security: "#2C3E50",
  charging: "#F39C12",
  lounge: "#8E44AD",
  atm: "#2C3E50",
  info: "#3498DB",
};

export default function Wayfinding() {
  const [filter, setFilter] = useState<FilterType>("all");
  const [selectedPoint, setSelectedPoint] = useState<string | null>(null);
  const [showDirections, setShowDirections] = useState(false);

  const filteredPoints = filter === "all" ? mapPoints : mapPoints.filter(p => p.type === filter);
  const selected = mapPoints.find(p => p.id === selectedPoint);
  const yourGate = mapPoints.find(p => p.name === `Gate ${sampleFlight.gate}`);

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="px-4 pt-12 pb-3">
        <h1 className="text-2xl font-bold text-gray-900 mb-1">Terminal Map</h1>
        <p className="text-sm text-gray-500">Singapore Changi · {sampleFlight.terminal}</p>
      </div>

      {/* Filters */}
      <div className="px-4 mb-3">
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
          {filterOptions.map(opt => (
            <button
              key={opt.id}
              onClick={() => setFilter(opt.id)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                filter === opt.id
                  ? "bg-primary text-white shadow-sm"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {opt.icon}
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Map Area */}
      <div className="flex-1 mx-4 mb-3 bg-gradient-to-b from-blue-50 to-sky-50 rounded-3xl border border-gray-200 relative overflow-hidden">
        {/* Grid lines */}
        <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e0e7ef" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>

        {/* Terminal outline */}
        <div className="absolute inset-4 border-2 border-dashed border-blue-200 rounded-2xl" />

        {/* Concourse label */}
        <div className="absolute top-6 left-1/2 -translate-x-1/2 text-xs font-semibold text-blue-300 tracking-wider uppercase">
          Concourse B · Terminal 3
        </div>

        {/* Map points */}
        {filteredPoints.map(point => {
          const isYourGate = point.name === `Gate ${sampleFlight.gate}`;
          const isSelected = selectedPoint === point.id;
          return (
            <motion.button
              key={point.id}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", delay: Math.random() * 0.3 }}
              onClick={() => {
                setSelectedPoint(point.id);
                setShowDirections(false);
              }}
              className={`absolute z-10 flex flex-col items-center group`}
              style={{ left: `${point.x}%`, top: `${point.y}%`, transform: "translate(-50%, -50%)" }}
            >
              <div
                className={`w-6 h-6 rounded-full flex items-center justify-center shadow-sm transition-all ${
                  isSelected ? "ring-4 ring-blue-200 scale-125" : ""
                } ${isYourGate ? "ring-4 ring-blue-300 animate-pulse" : ""}`}
                style={{ backgroundColor: pointColors[point.type] || "#999" }}
              >
                {point.type === "gate" ? (
                  <Plane size={10} className="text-white" />
                ) : point.type === "restaurant" ? (
                  <Coffee size={10} className="text-white" />
                ) : point.type === "store" ? (
                  <ShoppingBag size={10} className="text-white" />
                ) : point.type === "wellness" ? (
                  <Sparkles size={10} className="text-white" />
                ) : point.type === "security" ? (
                  <Shield size={10} className="text-white" />
                ) : point.type === "entertainment" ? (
                  <Gamepad2 size={10} className="text-white" />
                ) : (
                  <MapPin size={10} className="text-white" />
                )}
              </div>
              <span className={`text-[8px] font-medium mt-0.5 whitespace-nowrap ${
                isYourGate ? "text-primary font-bold text-[9px]" : "text-gray-500"
              }`}>
                {point.name.replace("Gate ", "")}
              </span>
            </motion.button>
          );
        })}

        {/* Your location indicator */}
        <div
          className="absolute z-20"
          style={{ left: "50%", top: "65%", transform: "translate(-50%, -50%)" }}
        >
          <div className="relative">
            <div className="w-4 h-4 bg-blue-500 rounded-full border-2 border-white shadow-lg" />
            <div className="absolute inset-0 w-4 h-4 bg-blue-500 rounded-full animate-ping opacity-30" />
          </div>
          <span className="text-[8px] font-bold text-blue-600 whitespace-nowrap ml-3 -mt-3 absolute">You</span>
        </div>
      </div>

      {/* Selected Point Info */}
      {selected && (
        <motion.div
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          className="mx-4 mb-3 bg-white rounded-2xl border border-gray-100 p-4 shadow-lg"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ backgroundColor: `${pointColors[selected.type]}15`, color: pointColors[selected.type] }}
              >
                <MapPin size={20} />
              </div>
              <div>
                <div className="font-semibold text-gray-900">{selected.name}</div>
                <div className="text-xs text-gray-500 capitalize">{selected.type} · Floor {selected.floor}</div>
              </div>
            </div>
            <button
              onClick={() => setShowDirections(!showDirections)}
              className="bg-primary text-white px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5"
            >
              <Navigation size={14} />
              Directions
            </button>
          </div>

          {showDirections && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className="mt-3 pt-3 border-t border-gray-100"
            >
              <div className="flex items-center gap-3 text-sm text-gray-700">
                <Footprints size={16} className="text-primary" />
                <span>Walk straight, then turn left at the duty-free</span>
              </div>
              <div className="flex items-center gap-3 mt-2">
                <Clock size={14} className="text-gray-400" />
                <span className="text-xs text-gray-500">Estimated: 4 min walk (280m)</span>
              </div>
            </motion.div>
          )}
        </motion.div>
      )}

      {/* Quick navigate to your gate */}
      {!selected && (
        <div className="mx-4 mb-3 bg-primary/5 rounded-2xl p-4 border border-primary/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <Plane size={20} className="text-primary" />
            </div>
            <div className="flex-1">
              <div className="font-semibold text-sm text-gray-900">Your Gate: {sampleFlight.gate}</div>
              <div className="text-xs text-gray-500">~5 min walk from your current location</div>
            </div>
            <button
              onClick={() => yourGate && setSelectedPoint(yourGate.id)}
              className="bg-primary text-white px-3 py-1.5 rounded-xl text-xs font-semibold"
            >
              Go
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
