"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import Image from "next/image";

const awards = [
  {
    src: "https://ruptivecreative.com/wp-content/uploads/2022/09/3-e1662758034407.png",
    alt: "Premio en Corea",
    width: 400,
    height: 400,
    description: "Premio a la Innovación Digital",
    location: "Seoul, Corea del Sur 2019"
  },
  {
    src: "https://ruptivecreative.com/wp-content/uploads/2022/09/4-e1662758060819.png",
    alt: "Premio en Austria",
    width: 400,
    height: 400,
    description: "Reconocimiento Internacional",
    location: "Salzburgo, Austria 2017"
  }
];

export default function AwardsSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section className="relative overflow-hidden">
      {/* Fondo negro sólido para toda la sección */}
      <div className="absolute inset-0 bg-black" />
      
      {/* Doble gradiente de transición en la parte inferior */}
      <div className="absolute bottom-0 left-0 right-0 h-64">
        {/* Primera capa de gradiente - más fuerte */}
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/50 to-transparent" />
        {/* Segunda capa de gradiente - más sutil */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/30 to-transparent" />
      </div>
      
      <div className="container relative z-10 mx-auto py-20">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="flex flex-col md:flex-row items-center justify-center gap-12 mb-16"
        >
          {awards.map((award, index) => (
            <motion.div
              key={award.alt}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.2, duration: 0.8 }}
              className="group hover:scale-105 transition-transform duration-300"
            >
              <div className="relative p-8">
                {/* Efecto de resplandor más sutil */}
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/0 to-blue-500/0 group-hover:from-purple-500/8 group-hover:to-blue-500/8 blur-xl scale-110 group-hover:scale-115 transition-all duration-500" />
                
                {/* Contenido del premio */}
                <div className="relative z-10 flex flex-col items-center gap-6">
                  {/* Imagen del premio con efectos sutiles */}
                  <div className="relative w-64 h-64 group-hover:drop-shadow-[0_0_25px_rgba(147,51,234,0.3)] transition-all duration-300">
                    <Image
                      src={award.src}
                      alt={award.alt}
                      fill
                      className="object-contain relative z-10 filter drop-shadow-lg group-hover:brightness-105 transition-all duration-300"
                    />
                    
                    {/* Efecto de brillo sutil */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/2 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  
                  {/* Información del premio */}
                  <div className="text-center space-y-3">
                    <h3 className="text-xl font-bold text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-blue-400 transition-all duration-300">
                      {award.description}
                    </h3>
                    <p className="text-sm text-gray-300 group-hover:text-purple-300 font-medium transition-colors duration-300">
                      {award.location}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}