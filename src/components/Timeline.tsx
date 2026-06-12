import { motion } from "framer-motion";
import { Heart, Smile, MessageCircle, Trophy, Flower2 } from "lucide-react";
import { timelineEvents } from "../data/mockData";

const getIcon = (type: string) => {
  const props = { className: "w-6 h-6 text-white" };
  switch (type) {
    case "heart": return <Heart {...props} />;
    case "smile": return <Smile {...props} />;
    case "message": return <MessageCircle {...props} />;
    case "trophy": return <Trophy {...props} />;
    case "rose": return <Flower2 {...props} />;
    default: return <Heart {...props} />;
  }
};

export const Timeline = () => {
  return (
    <section className="w-full py-24 px-6 bg-white overflow-hidden">
      <div className="max-w-4xl mx-auto relative">
        <motion.div 
          className="text-center mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-5xl font-playfair text-text mb-4">Nossa Linha do Tempo</h2>
          <p className="text-text/70 text-lg font-light max-w-2xl mx-auto">
            Cada pequeno momento que nos trouxe até aqui.
          </p>
        </motion.div>

        <div className="relative pb-8">
          {/* The Vertical Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-highlight/30 md:-translate-x-1/2"></div>

          <div className="space-y-16">
            {timelineEvents.map((event, index) => (
              <motion.div 
                key={event.id}
                className={`relative flex items-center md:justify-between w-full ${
                  index % 2 === 0 ? "md:flex-row-reverse" : "flex-row"
                }`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                {/* Timeline dot/icon */}
                <div className="absolute left-4 md:left-1/2 -translate-x-1/2 bg-highlight w-10 h-10 rounded-full flex items-center justify-center shadow-md shadow-highlight/40 border-4 border-white z-10">
                  {getIcon(event.iconType)}
                </div>

                {/* Desktop Empty Space (for alignment) */}
                <div className="hidden md:block w-5/12"></div>

                {/* Content Box */}
                <div className="w-full ml-14 md:ml-0 md:w-5/12">
                  <div className="bg-primary/30 p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                    {event.date && (
                      <span className="text-highlight font-semibold text-sm tracking-wider uppercase mb-2 block">
                        {event.date}
                      </span>
                    )}
                    <h3 className="text-xl font-playfair font-semibold text-text mb-3">
                      {event.title}
                    </h3>
                    <p className="text-text/70 font-light leading-relaxed">
                      {event.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
