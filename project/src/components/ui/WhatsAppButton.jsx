/**
 * WhatsAppButton - Floating WhatsApp contact button
 * Desktop: Fixed position on right side
 * Mobile: Fixed position at bottom
 */
import { MessageCircle } from 'lucide-react';

export default function WhatsAppButton({ phoneNumber, className = '' }) {
  // Format phone number for WhatsApp API (remove spaces, dashes, etc.)
  const formattedPhone = phoneNumber?.replace(/[^0-9]/g, '');
  const whatsappUrl = formattedPhone ? `https://wa.me/${formattedPhone}` : '#';

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contact us on WhatsApp"
      className={`
        fixed z-50
        bg-[#25D366] hover:bg-[#128C7E]
        text-white shadow-lg
        flex items-center justify-center
        transition-all duration-300
        hover:scale-110
        ${className}
        w-14 h-14 md:w-16 md:h-16
        bottom-6 right-6 md:bottom-8 md:right-8
      `}
    >
      <MessageCircle size={24} className="md:hidden" />
      <MessageCircle size={32} className="hidden md:block" />
    </a>
  );
}
