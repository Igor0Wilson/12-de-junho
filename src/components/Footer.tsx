import { Heart } from "lucide-react";
import { motion } from "framer-motion";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full py-8 bg-primary border-t border-highlight/10 flex flex-col items-center justify-center gap-3">
      <motion.div
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
      >
        <Heart className="w-5 h-5 text-button fill-button" />
      </motion.div>
      <p className="text-sm text-text/50 font-light tracking-wide text-center px-4">
        Feito com amor para Ana Flavia ❤️
      </p>
    </footer>
  );
};
