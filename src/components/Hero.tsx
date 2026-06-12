import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

export const Hero = () => {
  const handleScroll = () => {
    const gallerySection = document.getElementById("gallery");
    if (gallerySection) {
      gallerySection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-[100svh] w-full flex flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#F3EBE6] to-primary">
      {/* Subtle floating particles (simple CSS/motion implementation) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-highlight/20"
            style={{
              width: Math.random() * 8 + 4 + "px",
              height: Math.random() * 8 + 4 + "px",
              top: Math.random() * 100 + "%",
              left: Math.random() * 100 + "%",
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration: Math.random() * 3 + 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <div className="z-10 text-center px-6 max-w-4xl mx-auto flex flex-col items-center">
        <motion.h1
          className="text-4xl md:text-6xl lg:text-7xl font-semibold text-text mb-6 tracking-tight leading-tight"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          Para a pessoa que marcou <br className="hidden md:block" /> 1 ano e meio da minha vida <span className="text-highlight">❤️</span>
        </motion.h1>

        <motion.p
          className="text-lg md:text-2xl text-text/80 mb-12 font-light max-w-2xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
        >
          Uma pequena lembrança de tudo que vivemos. Te amo Guducha!
        </motion.p>

        <motion.button
          onClick={handleScroll}
          className="group relative flex items-center gap-2 bg-button text-white px-8 py-4 rounded-full font-medium tracking-wide shadow-lg shadow-button/30 hover:shadow-button/50 transition-all duration-300 hover:-translate-y-1 overflow-hidden"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <span className="relative z-10">Abrir nossa história</span>
          <ChevronDown className="relative z-10 w-5 h-5 group-hover:translate-y-1 transition-transform" />
        </motion.button>
      </div>
    </section>
  );
};
