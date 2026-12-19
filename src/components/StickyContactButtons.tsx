"use client";

import React from "react";
import { Phone, MessageCircle } from "lucide-react";
import { motion } from "framer-motion";
import { BUSINESS_INFO } from "@/data/kalarikkal";

export function StickyContactButtons() {
  return (
    <div
      className="fixed bottom-5 right-5 z-40 flex flex-col gap-3"
      aria-label="Quick Contact Actions"
    >
      <motion.a
        href={BUSINESS_INFO.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contact Kalarikkal on WhatsApp"
        title="Chat on WhatsApp"
        whileHover={{ scale: 1.07 }}
        whileTap={{ scale: 0.96 }}
        className="w-12 h-12 sm:w-13 sm:h-13 rounded-full bg-[#25D366] text-white shadow-lg hover:shadow-xl flex items-center justify-center transition-shadow border-2 border-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#164A32]"
      >
        <MessageCircle className="w-6 h-6" aria-hidden="true" />
      </motion.a>

      <motion.a
        href={BUSINESS_INFO.phoneHref}
        aria-label="Call Kalarikkal at +91 97472 46344"
        title="Call +91 97472 46344"
        whileHover={{ scale: 1.07 }}
        whileTap={{ scale: 0.96 }}
        className="w-12 h-12 sm:w-13 sm:h-13 rounded-full bg-[#164A32] text-white shadow-lg hover:shadow-xl flex items-center justify-center transition-shadow border-2 border-[#C5A46D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A46D]"
      >
        <Phone className="w-5 h-5" aria-hidden="true" />
      </motion.a>
    </div>
  );
}
