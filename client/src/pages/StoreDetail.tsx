import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import { stores } from "@shared/mockData";
import {
  ArrowLeft, Star, MapPin, ShoppingBag, Heart, Share2, Tag,
  Clock, Leaf, BookOpen, Navigation,
} from "lucide-react";
import { Button } from "@/components/ui/button";

interface Props {
  id: string;
}

function PriceLevel({ level }: { level: number }) {
  return (
    <span className="text-sm">
      {"$".repeat(level)}
      <span className="text-gray-300">{"$".repeat(4 - level)}</span>
    </span>
  );
}

export default function StoreDetail({ id }: Props) {
  const [, setLocation] = useLocation();
  const store = stores.find(s => s.id === id);

  if (!store) {
    return (
      <div className="px-4 pt-12 text-center">
        <p className="text-gray-500">Store not found</p>
        <Link href="/explore"><button className="text-primary text-sm mt-2">Back to Explore</button></Link>
      </div>
    );
  }

  return (
    <div className="pb-6">
      {/* Hero */}
      <div className="relative h-48 bg-gradient-to-br from-purple-200 to-pink-100 flex items-center justify-center">
        <ShoppingBag size={48} className="text-purple-400/50" />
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
        {store.hasSpecialOffer && (
          <div className="absolute bottom-3 left-4 px-3 py-1 bg-red-500 text-white text-xs font-semibold rounded-full flex items-center gap-1">
            <Tag size={12} /> Special Offer
          </div>
        )}
      </div>

      <div className="px-4 -mt-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl p-5 shadow-lg border border-gray-100 mb-4"
        >
          <h1 className="text-xl font-bold text-gray-900 mb-1">{store.name}</h1>
          <p className="text-sm text-gray-500 mb-3">{store.category}</p>

          <div className="flex items-center gap-4 mb-4">
            <PriceLevel level={store.priceLevel} />
            {store.isLocal && (
              <span className="text-xs px-2 py-0.5 bg-green-50 text-green-600 rounded-full font-medium flex items-center gap-1">
                <Leaf size={10} /> Local Brand
              </span>
            )}
            <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${store.isOpen ? "bg-green-50 text-green-600" : "bg-red-50 text-red-600"}`}>
              {store.isOpen ? "Open Now" : "Closed"}
            </span>
          </div>

          <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
            <MapPin size={14} />
            <span>{store.gate} · {store.terminal}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Clock size={14} />
            <span>{store.hours}</span>
          </div>

          <p className="text-sm text-gray-600 mt-4 leading-relaxed">{store.description}</p>

          {store.hasSpecialOffer && (
            <div className="mt-4 p-3 bg-red-50 rounded-xl border border-red-100">
              <div className="flex items-center gap-2 mb-1">
                <Tag size={14} className="text-red-500" />
                <span className="text-xs font-semibold text-red-700">Special Offer</span>
              </div>
              <p className="text-xs text-red-600">{store.specialOfferText}</p>
            </div>
          )}

          {store.artisanStory && (
            <div className="mt-4 p-3 bg-amber-50 rounded-xl border border-amber-100">
              <div className="flex items-center gap-2 mb-1">
                <BookOpen size={14} className="text-amber-600" />
                <span className="text-xs font-semibold text-amber-700">Artisan Story</span>
              </div>
              <p className="text-xs text-amber-800/80 leading-relaxed">{store.artisanStory}</p>
            </div>
          )}
        </motion.div>

        <div className="flex flex-wrap gap-2 mb-4">
          {store.tags.map(tag => (
            <span key={tag} className="text-xs px-3 py-1 bg-gray-100 text-gray-600 rounded-full">{tag}</span>
          ))}
        </div>

        <div className="flex gap-3">
          <Button className="flex-1 h-12 rounded-2xl text-sm font-semibold shadow-lg shadow-primary/25">
            Save to Wishlist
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
