import { motion } from "framer-motion";

export const FinalMessage = () => {
  return (
    <section className="w-full py-32 px-6 bg-[#F3EBE6] flex justify-center items-center">
      <motion.div 
        className="text-center max-w-2xl"
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 1 }}
      >
        <p className="text-2xl md:text-4xl font-playfair text-text leading-relaxed mb-8">
          "Independentemente do caminho que a vida tomar, obrigado por tudo."
        </p>
        <p className="text-xl text-text/60 font-light tracking-wide">
          Com carinho, Igor
        </p>
      </motion.div>
    </section>
  );
};
