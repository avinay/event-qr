"use client";

import { useState, useEffect } from "react";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { UserProfile } from "@/types";
import { ProfileEditor } from "@/components/ProfileEditor";
import { QRGenerator } from "@/components/QRGenerator";
import { Edit2, Share2, User } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const emptyProfile: UserProfile = {
  name: "",
  role: "",
  company: "",
  email: "",
  phone: "",
};

export default function ProfilePage() {
  // We use a key that identifies this user's own profile
  const [profile, setProfile] = useLocalStorage<UserProfile>("my-profile", emptyProfile);
  const [isEditing, setIsEditing] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    // If name is empty, default to edit mode
    if (!profile.name) {
      setIsEditing(true);
    }
  }, [profile.name]);

  const handleSave = (newProfile: UserProfile) => {
    setProfile(newProfile);
    setIsEditing(false);
  };

  if (!isMounted) return null;

  return (
    <div className="p-6 pt-12 flex flex-col items-center min-h-screen">
      <div className="w-full flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold tracking-tight">
          {isEditing ? "Edit Profile" : "My ID Card"}
        </h1>
        <button
          onClick={() => setIsEditing(!isEditing)}
          className="p-2 rounded-full bg-surface border border-white/10 hover:bg-white/5 transition-colors"
        >
          {isEditing ? <Share2 className="w-5 h-5" /> : <Edit2 className="w-5 h-5" />}
        </button>
      </div>

      <AnimatePresence mode="wait">
        {isEditing ? (
          <motion.div
            key="editor"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="w-full"
          >
            <ProfileEditor profile={profile} onSave={handleSave} />
          </motion.div>
        ) : (
          <motion.div
            key="card"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="w-full flex flex-col items-center"
          >
            <div className="mb-8">
               <QRGenerator data={profile} />
            </div>
            
            <div className="w-full glass rounded-2xl p-6 space-y-4 border-t border-white/10">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-xl font-bold text-white">
                  {profile.name ? profile.name.charAt(0).toUpperCase() : <User />}
                </div>
                <div>
                  <h2 className="text-xl font-bold">{profile.name || "Your Name"}</h2>
                  <p className="text-muted">{profile.role || "Your Role"}</p>
                </div>
              </div>
              <div className="pt-4 border-t border-white/5 space-y-2 text-sm text-slate-300">
                <p><span className="text-muted mr-2">@</span> {profile.email || "email@example.com"}</p>
                <p><span className="text-muted mr-2">🏢</span> {profile.company || "Company Inc."}</p>
                <p><span className="text-muted mr-2">📞</span> {profile.phone || "Phone Number"}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

