import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { UserProfile, PersonaType } from "@shared/schema";
import { personas, interestOptions, dietaryOptions } from "@shared/mockData";
import { Button } from "@/components/ui/button";
import { Camera, Clock, Shield, Heart, Crown, ChevronRight, ChevronLeft, Plane, Sparkles } from "lucide-react";

const iconMap: Record<string, React.ReactNode> = {
  Camera: <Camera size={28} />,
  Clock: <Clock size={28} />,
  Shield: <Shield size={28} />,
  Heart: <Heart size={28} />,
  Crown: <Crown size={28} />,
};

interface OnboardingProps {
  profile: UserProfile;
  setProfile: (updates: Partial<UserProfile>) => void;
}

export default function Onboarding({ profile, setProfile }: OnboardingProps) {
  const [step, setStep] = useState(0);
  const [selectedPersona, setSelectedPersona] = useState<PersonaType | null>(null);
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const [selectedDietary, setSelectedDietary] = useState<string[]>([]);

  const toggleInterest = (interest: string) => {
    setSelectedInterests(prev =>
      prev.includes(interest) ? prev.filter(i => i !== interest) : [...prev, interest]
    );
  };

  const toggleDietary = (item: string) => {
    if (item === "No Restrictions") {
      setSelectedDietary(["No Restrictions"]);
      return;
    }
    setSelectedDietary(prev => {
      const without = prev.filter(d => d !== "No Restrictions");
      return without.includes(item) ? without.filter(d => d !== item) : [...without, item];
    });
  };

  const handleComplete = () => {
    setProfile({
      persona: selectedPersona || "experientialist",
      interests: selectedInterests,
      dietaryRestrictions: selectedDietary,
      onboardingComplete: true,
    });
  };

  const canProceed = () => {
    if (step === 0) return true;
    if (step === 1) return selectedPersona !== null;
    if (step === 2) return selectedInterests.length > 0;
    return true;
  };

  const slideVariants = {
    enter: (direction: number) => ({ x: direction > 0 ? 300 : -300, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (direction: number) => ({ x: direction > 0 ? -300 : 300, opacity: 0 }),
  };

  const [direction, setDirection] = useState(1);

  const next = () => {
    if (step === 3) {
      handleComplete();
      return;
    }
    setDirection(1);
    setStep(s => s + 1);
  };

  const back = () => {
    setDirection(-1);
    setStep(s => s - 1);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-sky-50 flex flex-col max-w-md mx-auto">
      {/* Header */}
      <div className="pt-12 pb-4 px-6">
        {step > 0 && (
          <button onClick={back} className="flex items-center text-gray-500 mb-4">
            <ChevronLeft size={20} />
            <span className="text-sm">Back</span>
          </button>
        )}
        {/* Progress */}
        <div className="flex gap-2 mb-2">
          {[0, 1, 2, 3].map(i => (
            <div
              key={i}
              className={`h-1 flex-1 rounded-full transition-colors duration-300 ${
                i <= step ? "bg-primary" : "bg-gray-200"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 px-6 overflow-hidden">
        <AnimatePresence custom={direction} mode="wait">
          {step === 0 && (
            <motion.div
              key="welcome"
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3 }}
              className="flex flex-col items-center text-center pt-8"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", delay: 0.2 }}
                className="w-24 h-24 bg-primary/10 rounded-3xl flex items-center justify-center mb-8"
              >
                <Plane size={40} className="text-primary" />
              </motion.div>
              <h1 className="text-3xl font-bold text-gray-900 mb-3">
                Welcome to <span className="gradient-text">NEXUS</span>
              </h1>
              <p className="text-gray-500 text-lg leading-relaxed mb-4">
                Your airport experience, reimagined. Discover dining, wellness, entertainment, and more — all personalized just for you.
              </p>
              <div className="flex items-center gap-2 text-sm text-primary/70 mt-4">
                <Sparkles size={16} />
                <span>Singapore Changi Airport</span>
              </div>
            </motion.div>
          )}

          {step === 1 && (
            <motion.div
              key="persona"
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3 }}
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-2">What type of traveler are you?</h2>
              <p className="text-gray-500 mb-6">This helps us personalize your experience</p>
              <div className="space-y-3">
                {personas.map((persona, i) => (
                  <motion.button
                    key={persona.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.08 }}
                    onClick={() => setSelectedPersona(persona.id)}
                    className={`w-full flex items-center gap-4 p-4 rounded-2xl border-2 transition-all ${
                      selectedPersona === persona.id
                        ? "border-primary bg-primary/5 shadow-md"
                        : "border-gray-100 bg-white hover:border-gray-200"
                    }`}
                  >
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center"
                      style={{ backgroundColor: `${persona.color}15`, color: persona.color }}
                    >
                      {iconMap[persona.icon]}
                    </div>
                    <div className="text-left flex-1">
                      <div className="font-semibold text-gray-900">{persona.name}</div>
                      <div className="text-sm text-gray-500">{persona.tagline}</div>
                    </div>
                    {selectedPersona === persona.id && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="w-6 h-6 bg-primary rounded-full flex items-center justify-center"
                      >
                        <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
                          <path d="M1 5L5 9L13 1" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </motion.div>
                    )}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="interests"
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3 }}
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-2">What interests you?</h2>
              <p className="text-gray-500 mb-6">Select all that apply — we'll tailor your recommendations</p>
              <div className="flex flex-wrap gap-3">
                {interestOptions.map((interest, i) => (
                  <motion.button
                    key={interest}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.05 }}
                    onClick={() => toggleInterest(interest)}
                    className={`px-4 py-2.5 rounded-full text-sm font-medium transition-all ${
                      selectedInterests.includes(interest)
                        ? "bg-primary text-white shadow-md"
                        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                    }`}
                  >
                    {interest}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="dietary"
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3 }}
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Any dietary needs?</h2>
              <p className="text-gray-500 mb-6">We'll flag suitable restaurants and menu items</p>
              <div className="flex flex-wrap gap-3">
                {dietaryOptions.map((item, i) => (
                  <motion.button
                    key={item}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.05 }}
                    onClick={() => toggleDietary(item)}
                    className={`px-4 py-2.5 rounded-full text-sm font-medium transition-all ${
                      selectedDietary.includes(item)
                        ? "bg-primary text-white shadow-md"
                        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                    }`}
                  >
                    {item}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Footer Button */}
      <div className="p-6 pb-8">
        <Button
          onClick={next}
          disabled={!canProceed()}
          className="w-full h-14 rounded-2xl text-base font-semibold bg-primary hover:bg-primary/90 shadow-lg shadow-primary/25"
        >
          {step === 3 ? "Get Started" : "Continue"}
          <ChevronRight size={20} className="ml-1" />
        </Button>
        {step === 3 && (
          <button
            onClick={handleComplete}
            className="w-full mt-3 text-sm text-gray-400 hover:text-gray-600"
          >
            Skip for now
          </button>
        )}
      </div>
    </div>
  );
}
