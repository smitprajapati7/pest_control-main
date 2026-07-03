"use client";

import { MessageCircle, Phone, X } from "lucide-react";
import { useState } from "react";

export function FloatingButtons() {
  const [isChatOpen, setIsChatOpen] = useState(false);

  const openWhatsApp = () => {
    const message = encodeURIComponent(
      "Hello! I'm interested in your pest control services. Please provide more information."
    );
    window.open(`https://wa.me/919876543210?text=${message}`, "_blank");
  };

  return (
    <>
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
        <a
          href="tel:+919876543210"
          className="flex items-center justify-center w-14 h-14 rounded-full bg-brand-green-600 text-white shadow-lg hover:bg-brand-green-700 hover:scale-110 transition-all duration-300 animate-pulse"
          aria-label="Call Now"
        >
          <Phone className="w-6 h-6" />
        </a>
        <button
          onClick={openWhatsApp}
          className="flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] text-white shadow-lg hover:bg-[#20BD5A] hover:scale-110 transition-all duration-300"
          aria-label="WhatsApp"
        >
          <MessageCircle className="w-6 h-6" />
        </button>
      </div>

      {isChatOpen && (
        <div className="fixed bottom-24 right-6 z-50 w-80 max-w-[calc(100vw-3rem)] bg-white rounded-lg shadow-2xl overflow-hidden">
          <div className="bg-[#25D366] p-4 text-white">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                  <MessageCircle className="w-6 h-6" />
                </div>
                <div>
                  <div className="font-semibold">Pest Control Support</div>
                  <div className="text-xs opacity-80">Typically replies instantly</div>
                </div>
              </div>
              <button onClick={() => setIsChatOpen(false)}>
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
          <div className="p-4 bg-gray-50">
            <div className="bg-white rounded-lg p-3 shadow-sm">
              <p className="text-sm text-gray-800">
                Hello! How can we help you with pest control today?
              </p>
            </div>
          </div>
          <div className="p-4 border-t">
            <button
              onClick={openWhatsApp}
              className="w-full py-3 bg-[#25D366] text-white rounded-lg font-medium hover:bg-[#20BD5A] transition-colors flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-5 h-5" />
              Start WhatsApp Chat
            </button>
          </div>
        </div>
      )}
    </>
  );
}
