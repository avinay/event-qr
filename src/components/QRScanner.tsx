"use client";

import { useState, useEffect } from "react";
import { QrReader } from "react-qr-reader";
import { UserProfile } from "@/types";
import { motion } from "framer-motion";
import { X } from "lucide-react";

interface QRScannerProps {
  onScan: (data: UserProfile) => void;
  onError?: (error: any) => void;
}

export function QRScanner({ onScan, onError }: QRScannerProps) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const handleResult = (result: any, error: any) => {
    if (result) {
      try {
        const text = result?.text;
        if (!text) return;
        
        const data = JSON.parse(text);
        // Simple validation
        if (data.name && data.email) {
          onScan(data as UserProfile);
        }
      } catch (e) {
        console.error("Invalid QR Code data", e);
        if (onError) onError(e);
      }
    }
    if (error) {
      // console.info(error); // Frequent reads throw errors when no code is found
    }
  };

  if (!isMounted) return <div className="h-64 w-full bg-black/20 animate-pulse rounded-3xl" />;

  return (
    <div className="relative overflow-hidden rounded-3xl shadow-2xl shadow-primary/20 border border-primary/20">
      <QrReader
        onResult={handleResult}
        constraints={{ facingMode: "environment" }}
        containerStyle={{ width: "100%", paddingTop: "100%" }}
        videoContainerStyle={{ borderRadius: "1.5rem" }}
        videoStyle={{ objectFit: "cover", borderRadius: "1.5rem" }}
        ViewFinder={() => (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-64 h-64 border-2 border-primary/50 rounded-3xl relative">
                    <motion.div 
                        className="absolute top-0 left-0 w-full h-1 bg-primary shadow-[0_0_10px_rgba(99,102,241,0.8)]"
                        animate={{ top: ["0%", "100%", "0%"] }}
                        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    />
                    {/* Corners */}
                    <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-primary -mt-1 -ml-1 rounded-tl-xl"/>
                    <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-primary -mt-1 -mr-1 rounded-tr-xl"/>
                    <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-primary -mb-1 -ml-1 rounded-bl-xl"/>
                    <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-primary -mb-1 -mr-1 rounded-br-xl"/>
                </div>
            </div>
        )}
      />
      <div className="absolute top-4 inset-x-0 text-center">
         <span className="px-4 py-1.5 bg-black/50 backdrop-blur-md rounded-full text-xs font-medium text-white border border-white/10">
            Point camera at a Contact QR
         </span>
      </div>
    </div>
  );
}

