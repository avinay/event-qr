"use client";

import { useState } from "react";
import { QRScanner } from "@/components/QRScanner";
import { UserProfile, Contact } from "@/types";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { CheckCircle2, XCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";

export default function ScanPage() {
  const [contacts, setContacts] = useLocalStorage<Contact[]>("contacts", []);
  const [lastScanned, setLastScanned] = useState<UserProfile | null>(null);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const router = useRouter();

  const handleScan = (data: UserProfile) => {
    if (lastScanned && JSON.stringify(data) === JSON.stringify(lastScanned)) {
        return; // Debounce same scan
    }

    setLastScanned(data);
    
    // Check if already exists
    const exists = contacts.some(c => c.email === data.email);
    if (exists) {
        setStatus("error"); // Or "exists"
        setTimeout(() => setStatus("idle"), 2000);
        return;
    }

    // Add to contacts
    const newContact: Contact = {
        ...data,
        id: crypto.randomUUID(),
        timestamp: Date.now(),
    };

    setContacts([...contacts, newContact]);
    setStatus("success");
    
    // Optional: Vibrate if supported
    if (typeof navigator !== 'undefined' && navigator.vibrate) {
        navigator.vibrate(200);
    }

    // Reset after delay
    setTimeout(() => {
        setStatus("idle");
        setLastScanned(null);
        router.push("/contacts");
    }, 1500);
  };

  return (
    <div className="p-6 pt-12 min-h-screen flex flex-col">
      <h1 className="text-2xl font-bold mb-8 text-center">Scan QR Code</h1>
      
      <div className="flex-1 flex flex-col justify-center pb-24">
        <div className="relative">
            <QRScanner onScan={handleScan} />
            
            {/* Status Overlays */}
            <AnimatePresence>
                {status === "success" && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        className="absolute inset-0 z-10 flex items-center justify-center bg-black/60 backdrop-blur-sm rounded-3xl"
                    >
                        <div className="flex flex-col items-center text-green-400">
                            <CheckCircle2 className="w-16 h-16 mb-4" />
                            <span className="text-xl font-bold text-white">Contact Saved!</span>
                        </div>
                    </motion.div>
                )}
                
                {status === "error" && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        className="absolute inset-0 z-10 flex items-center justify-center bg-black/60 backdrop-blur-sm rounded-3xl"
                    >
                        <div className="flex flex-col items-center text-amber-400">
                            <XCircle className="w-16 h-16 mb-4" />
                            <span className="text-xl font-bold text-white">Already Added</span>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
        
        <p className="mt-8 text-center text-muted text-sm">
            Align the QR code within the frame to automatically scan and save the contact.
        </p>
      </div>
    </div>
  );
}

