import { motion } from "framer-motion";
import { photos } from "../data/mockData";

export const Gallery = () => {
  return (
    <section id="gallery" className="w-full py-24 px-6 bg-primary">
      <div className="max-w-5xl mx-auto">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-5xl font-playfair text-text mb-4">Nossas Lembranças</h2>
          <p className="text-text/70 text-lg font-light max-w-2xl mx-auto">
            Alguns dos momentos que guardo com mais carinho na memória.
          </p>
        </motion.div>

        <div className="flex justify-center">
          {photos.map((photo, index) => (
            <motion.div
              key={photo.id}
              className="group relative bg-card p-4 pb-8 rounded-sm shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-500 flex flex-col w-full max-w-md"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
            >
              <div className="overflow-hidden rounded-sm mb-6 aspect-[4/5] w-full bg-gray-100 flex items-center justify-center">
                <img 
                  src={photo.url} 
                  alt={photo.caption} 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </div>
              <div className="text-center px-4">
                <p className="font-playfair text-xl text-text mb-2 italic">"{photo.caption}"</p>
                {photo.date && (
                  <p className="text-sm text-text/50 uppercase tracking-widest font-medium">
                    {photo.date}
                  </p>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
