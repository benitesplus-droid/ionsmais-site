import { MessageCircle } from "lucide-react";
import { motion } from "framer-motion";

const WhatsAppButton = () => (
  <motion.a
    href="https://wa.me/5548984648635"
    target="_blank"
    rel="noopener noreferrer"
    initial={{ scale: 0, opacity: 0 }}
    animate={{ scale: 1, opacity: 1 }}
    transition={{ delay: 2, duration: 0.5, ease: "easeOut" }}
    whileHover={{ scale: 1.08 }}
    whileTap={{ scale: 0.95 }}
    className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[hsl(142,70%,45%)] rounded-full flex items-center justify-center shadow-[0_8px_24px_-4px_hsla(142,70%,45%,0.4)] hover:shadow-[0_12px_32px_-4px_hsla(142,70%,45%,0.5)] transition-shadow"
    aria-label="Falar no WhatsApp"
  >
    <MessageCircle size={24} className="text-primary-foreground" />
  </motion.a>
);

export default WhatsAppButton;
