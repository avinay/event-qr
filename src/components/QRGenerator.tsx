"use client";

import { QRCodeSVG } from "qrcode.react";
import { UserProfile } from "@/types";

interface QRGeneratorProps {
  data: UserProfile;
}

export function QRGenerator({ data }: QRGeneratorProps) {
  const qrValue = JSON.stringify(data);

  return (
    <div className="flex flex-col items-center justify-center p-8 bg-white rounded-3xl shadow-2xl shadow-primary/20">
      <div className="relative">
        <QRCodeSVG
          value={qrValue}
          size={200}
          level="M"
          includeMargin={false}
          fgColor="#0f172a"
        />
        {/* Decorative corners */}
        <div className="absolute -top-2 -left-2 w-8 h-8 border-t-4 border-l-4 border-primary rounded-tl-xl" />
        <div className="absolute -top-2 -right-2 w-8 h-8 border-t-4 border-r-4 border-primary rounded-tr-xl" />
        <div className="absolute -bottom-2 -left-2 w-8 h-8 border-b-4 border-l-4 border-primary rounded-bl-xl" />
        <div className="absolute -bottom-2 -right-2 w-8 h-8 border-b-4 border-r-4 border-primary rounded-br-xl" />
      </div>
      <p className="mt-6 text-slate-900 font-semibold text-center opacity-80">
        Scan to connect
      </p>
    </div>
  );
}

