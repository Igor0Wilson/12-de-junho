import { motion } from "framer-motion";
import { letter } from "../data/mockData";

export const Letter = () => {
  return (
    <section className="w-full py-24 px-6 bg-gradient-to-b from-white to-primary flex justify-center">
      <motion.div 
        className="max-w-3xl w-full bg-card p-8 md:p-16 rounded-sm shadow-[0_20px_50px_rgb(0,0,0,0.05)] relative"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        {/* Decorative corner accents */}
        <div className="absolute top-0 left-0 w-12 h-12 md:w-16 md:h-16 border-t-2 border-l-2 border-highlight/20 m-4 md:m-6"></div>
        <div className="absolute bottom-0 right-0 w-12 h-12 md:w-16 md:h-16 border-b-2 border-r-2 border-highlight/20 m-4 md:m-6"></div>

        <h2 className="text-2xl md:text-3xl font-playfair text-text mb-8 md:mb-10 italic text-center md:text-left">
          {letter.greeting}
        </h2>
        
        <div className="space-y-6 text-text/80 font-light leading-relaxed text-base md:text-lg text-left">
          {letter.body.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>

        <div className="mt-16 text-right">
          <p className="font-playfair text-xl text-highlight italic">
            {letter.closing}
          </p>
        </div>
      </motion.div>
    </section>
  );
};
