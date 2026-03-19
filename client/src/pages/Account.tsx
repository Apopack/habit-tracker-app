import { useState } from "react";
import { motion } from "framer-motion";
import type { UserProfile } from "@shared/schema";
import { personas } from "@shared/mockData";
import {
  User, Star, Award, Settings, ChevronRight, LogOut, Bell,
  Globe, Shield, Heart, Plane, Crown, Camera, Clock, Sparkles,
  Edit2, Trophy,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

const tierColors: Record<string, { bg: string; text: string; border: string }> = {
  bronze: { bg: "bg-orange-50", text: "text-orange-700", border: "border-orange-200" },
  silver: { bg: "bg-gray-50", text: "text-gray-700", border: "border-gray-200" },
  gold: { bg: "bg-amber-50", text: "text-amber-700", border: "border-amber-200" },
  platinum: { bg: "bg-purple-50", text: "text-purple-700", border: "border-purple-200" },
};

const iconMap: Record<string, React.ReactNode> = {
  Camera: <Camera size={20} />,
  Clock: <Clock size={20} />,
  Shield: <Shield size={20} />,
  Heart: <Heart size={20} />,
  Crown: <Crown size={20} />,
};

interface AccountProps {
  profile: UserProfile;
  setProfile: (updates: Partial<UserProfile>) => void;
  resetProfile: () => void;
}

export default function Account({ profile, setProfile, resetProfile }: AccountProps) {
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(profile.name);
  const { toast } = useToast();

  const persona = personas.find(p => p.id === profile.persona);
  const tier = tierColors[profile.loyaltyTier] || tierColors.bronze;
  const nextTierPoints = profile.loyaltyTier === "bronze" ? 5000 : profile.loyaltyTier === "silver" ? 10000 : profile.loyaltyTier === "gold" ? 25000 : 50000;
  const progressPercent = Math.min(100, (profile.loyaltyPoints / nextTierPoints) * 100);

  const handleSave = () => {
    setProfile({ name });
    setEditing(false);
    toast({ title: "Profile updated" });
  };

  return (
    <div className="px-4 pt-12 pb-4">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Account</h1>
      </motion.div>

      {/* Profile Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-3xl border border-gray-100 p-5 mb-4 shadow-sm"
      >
        <div className="flex items-center gap-4 mb-4">
          <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center">
            <User size={28} className="text-primary" />
          </div>
          <div className="flex-1">
            {editing ? (
              <div className="flex gap-2">
                <input
                  type="text"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  className="border rounded-lg px-3 py-1 text-sm flex-1"
                  autoFocus
                />
                <Button size="sm" onClick={handleSave}>Save</Button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-gray-900">{profile.name}</h2>
                <button onClick={() => setEditing(true)}>
                  <Edit2 size={14} className="text-gray-400" />
                </button>
              </div>
            )}
            <div className="flex items-center gap-2 mt-1">
              <div
                className="w-5 h-5 rounded flex items-center justify-center"
                style={{ backgroundColor: `${persona?.color}15`, color: persona?.color }}
              >
                {persona && iconMap[persona.icon]}
              </div>
              <span className="text-xs text-gray-500">{persona?.name}</span>
            </div>
          </div>
        </div>

        {/* Interests */}
        {profile.interests.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-3">
            {profile.interests.map(interest => (
              <span key={interest} className="text-[10px] px-2 py-0.5 bg-gray-100 text-gray-500 rounded-full">{interest}</span>
            ))}
          </div>
        )}
      </motion.div>

      {/* Loyalty Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className={`rounded-3xl p-5 mb-4 border ${tier.bg} ${tier.border}`}
      >
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Trophy size={18} className={tier.text} />
            <span className={`text-sm font-bold capitalize ${tier.text}`}>
              {profile.loyaltyTier} Member
            </span>
          </div>
          <span className={`text-xs font-medium ${tier.text}`}>
            NEXUS Rewards
          </span>
        </div>
        <div className="text-3xl font-bold text-gray-900 mb-1">
          {profile.loyaltyPoints.toLocaleString()}
          <span className="text-sm font-normal text-gray-500 ml-1">points</span>
        </div>
        <div className="mb-2">
          <div className="flex justify-between text-xs text-gray-500 mb-1">
            <span>Progress to next tier</span>
            <span>{nextTierPoints.toLocaleString()} pts</span>
          </div>
          <div className="w-full h-2 bg-white rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 1, delay: 0.5 }}
              className="h-full bg-primary rounded-full"
            />
          </div>
        </div>
        <p className="text-xs text-gray-500">
          Earn points for dining, shopping, and booking services at the airport.
        </p>
      </motion.div>

      {/* Settings Menu */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-3xl border border-gray-100 overflow-hidden shadow-sm"
      >
        {[
          { icon: Bell, label: "Notifications", desc: "Manage alerts & reminders" },
          { icon: Globe, label: "Language", desc: "English" },
          { icon: Plane, label: "Flight Info", desc: "SQ321 · SIN → DXB" },
          { icon: Shield, label: "Privacy & Security", desc: "Data preferences" },
          { icon: Star, label: "Rate NEXUS", desc: "Help us improve" },
        ].map(({ icon: Icon, label, desc }, i) => (
          <button
            key={label}
            className="w-full flex items-center gap-4 p-4 hover:bg-gray-50 transition-colors border-b border-gray-50 last:border-0"
          >
            <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center">
              <Icon size={18} className="text-gray-500" />
            </div>
            <div className="flex-1 text-left">
              <div className="text-sm font-medium text-gray-900">{label}</div>
              <div className="text-xs text-gray-500">{desc}</div>
            </div>
            <ChevronRight size={16} className="text-gray-400" />
          </button>
        ))}
      </motion.div>

      {/* Reset / Sign Out */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mt-4"
      >
        <button
          onClick={() => {
            resetProfile();
            toast({ title: "Profile reset", description: "Starting fresh with onboarding." });
          }}
          className="w-full flex items-center justify-center gap-2 py-3 text-red-500 text-sm font-medium hover:bg-red-50 rounded-xl transition-colors"
        >
          <LogOut size={16} />
          Reset Profile & Restart Onboarding
        </button>
      </motion.div>

      <p className="text-center text-[10px] text-gray-300 mt-6">NEXUS v1.0 · Singapore Changi Airport</p>
    </div>
  );
}
