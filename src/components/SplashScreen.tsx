import { motion } from "framer-motion";
import { Gift } from "lucide-react";

interface SplashScreenProps {
  onOpen: () => void;
}

export const SplashScreen = ({ onOpen }: SplashScreenProps) => {
  return (
    <motion.div
      className="fixed inset-0 z-50 bg-primary flex flex-col items-center justify-center px-6"
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        className="flex flex-col items-center text-center max-w-md"
      >
        <div className="mb-8 p-6 bg-white/50 rounded-full shadow-lg text-highlight">
          <Gift className="w-12 h-12" />
        </div>

        <h1 className="text-3xl md:text-4xl font-playfair text-text mb-12 leading-relaxed">
          Meu presente pra você ❤️
        </h1>

        <motion.button
          onClick={() => {
            window.scrollTo(0, 0);
            onOpen();
          }}
          className="bg-button text-white px-8 py-4 rounded-full font-medium tracking-wide shadow-lg shadow-button/30 hover:shadow-button/50 transition-all duration-300 hover:-translate-y-1 active:translate-y-0"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Abrir presente
        </motion.button>
      </motion.div>
    </motion.div>
  );
};
