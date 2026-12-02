import React from 'react';
import { MessageCircle } from 'lucide-react';

export default function FloatingWhatsApp() {
  const waUrl = "https://wa.me/919737247396?text=Hello%20Aventa%2C%20I%27d%20like%20to%20enquire%20about%20your%20bathroom%20accessories.";

  return (
    <a 
      className="btn floating-wa" 
      href={waUrl} 
      target="_blank" 
      rel="noopener noreferrer" 
      aria-label="Chat directly on WhatsApp"
      style={{
        boxShadow: '0 12px 30px rgba(0,0,0,0.5)',
        zIndex: 40
      }}
    >
      <MessageCircle size={18} />
      <span>Chat on WhatsApp</span>
    </a>
  );
}
