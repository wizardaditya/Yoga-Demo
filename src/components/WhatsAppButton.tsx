import { MessageCircle } from 'lucide-react';

export default function WhatsAppButton() {
  const whatsappLink = "https://wa.me/919876543210?text=Namaste!%20I'd%20like%20to%20know%20more%20about%20yoga%20classes%20at%20Praana%20Studio.";

  return (
    <a
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      className="hidden md:flex fixed bottom-6 right-6 z-40 items-center gap-3 bg-green-500 hover:bg-green-600 text-white px-4 py-3 rounded-full shadow-lg transition-all duration-300 animate-pulse"
      aria-label="Chat with us on WhatsApp"
    >
      <MessageCircle size={24} />
      <span className="font-body font-semibold text-sm">Chat with us</span>
    </a>
  );
}
