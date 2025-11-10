// components/sections/PartnersSection.tsx
"use client";

import React from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import Image from "next/image";

const empresas = [
  {
    src: "https://ruptivecreative.com/wp-content/uploads/2022/12/3-4.png",
    alt: "Empresa 1",
    width: 250,
    height: 120,
  },
  {
    src: "https://ruptivecreative.com/wp-content/uploads/2022/12/5-2.png",
    alt: "Empresa 2",
    width: 250,
    height: 120,
  },
  {
    src: "https://ruptivecreative.com/wp-content/uploads/2022/12/6-1.png",
    alt: "Empresa 3",
    width: 250,
    height: 120,
  },
  {
    src: "https://ruptivecreative.com/wp-content/uploads/2022/12/7-1.png",
    alt: "Empresa 4",
    width: 250,
    height: 120,
  },
  {
    src: "https://ruptivecreative.com/wp-content/uploads/2022/12/9-1.png",
    alt: "Empresa 5",
    width: 250,
    height: 120,
  },
  {
    src: "https://ruptivecreative.com/wp-content/uploads/2022/12/1-4.png",
    alt: "Empresa 6",
    width: 250,
    height: 120,
  },
  {
    src: "https://ruptivecreative.com/wp-content/uploads/2022/12/11-1.png",
    alt: "Empresa 7",
    width: 250,
    height: 120,
  },
  {
    src: "https://ruptivecreative.com/wp-content/uploads/2022/12/4-1.png",
    alt: "Empresa 8",
    width: 250,
    height: 120,
  },
  {
    src: "https://ruptivecreative.com/wp-content/uploads/2022/12/8-1.png",
    alt: "Empresa 9",
    width: 250,
    height: 120,
  },
  {
    src: "https://ruptivecreative.com/wp-content/uploads/2022/12/16-1.png",
    alt: "Empresa 10",
    width: 250,
    height: 120,
  },
  {
    src: "https://ruptivecreative.com/wp-content/uploads/2022/12/18-2.png",
    alt: "Empresa 11",
    width: 250,
    height: 120,
  },
  {
    src: "https://ruptivecreative.com/wp-content/uploads/2022/12/20-1.png",
    alt: "Empresa 12",
    width: 250,
    height: 120,
  },
  {
    src: "https://ruptivecreative.com/wp-content/uploads/2022/12/22-1.png",
    alt: "Empresa 13",
    width: 250,
    height: 120,
  },
  {
    src: "https://ruptivecreative.com/wp-content/uploads/2022/12/13-1.png",
    alt: "Empresa 14",
    width: 250,
    height: 120,
  },
  {
    src: "https://ruptivecreative.com/wp-content/uploads/2022/12/17-1.png",
    alt: "Empresa 15",
    width: 250,
    height: 120,
  },
  {
    src: "https://ruptivecreative.com/wp-content/uploads/2022/12/23-1.png",
    alt: "Empresa 16",
    width: 250,
    height: 120,
  },
  {
    src: "https://ruptivecreative.com/wp-content/uploads/2022/12/19-1.png",
    alt: "Empresa 17",
    width: 250,
    height: 120,
  },
  {
    src: "https://ruptivecreative.com/wp-content/uploads/2022/12/21-1.png",
    alt: "Empresa 18",
    width: 250,
    height: 120,
  },
  {
    src: "https://ruptivecreative.com/wp-content/uploads/2022/12/14-1.png",
    alt: "Empresa 19",
    width: 250,
    height: 120,
  },
  {
    src: "https://ruptivecreative.com/wp-content/uploads/2022/12/15-1.png",
    alt: "Empresa 20",
    width: 250,
    height: 120,
  }
];

export default function PartnersSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  // Duplicamos las empresas 3 veces para el efecto infinito perfecto
  const tripleEmpresas = [...empresas, ...empresas, ...empresas];

  return (
    <section className="relative pt-24 pb-16 overflow-hidden">
      {/* Degradado superior para transición suave desde los premios */}
      <div className="absolute top-0 left-0 right-0 h-80">
        {/* Primera capa - gradiente fuerte desde negro */}
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/70 to-transparent" />
        {/* Segunda capa - gradiente sutil */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-transparent to-transparent" />
      </div>

      <div className="container relative mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Empresas que Confían en Nosotros
          </h2>
          <p className="text-xl text-gray-300">
            Transformando organizaciones a nivel global
          </p>
        </motion.div>

        {/* Carrusel infinito con máscara transparente */}
        <div 
          className="relative mx-auto max-w-[1400px] overflow-hidden"
          style={{
            maskImage: "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
            WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)"
          }}
        >

          {/* Contenedor del carrusel */}
          <div className="flex">
            <motion.div
              className="flex gap-8 min-w-max"
              animate={{ 
                x: [0, -1680] // Movimiento exacto de un set completo
              }}
              transition={{
                duration: 40, // Duración más lenta para mejor visualización
                ease: "linear",
                repeat: Infinity,
                repeatType: "loop"
              }}
              style={{
                width: "max-content"
              }}
            >
              {tripleEmpresas.map((empresa, index) => (
                <div
                  key={`${empresa.alt}-${index}`}
                  className="flex-shrink-0 flex items-center justify-center px-4"
                  style={{ width: "200px" }}
                >
                  <motion.div
                    whileHover={{ 
                      scale: 1.05,
                      transition: { duration: 0.2 }
                    }}
                    className="w-full h-20 flex items-center justify-center"
                  >
                    <Image
                      src={empresa.src}
                      alt={empresa.alt}
                      width={160}
                      height={80}
                      className="max-w-full max-h-full object-contain opacity-70 hover:opacity-100 transition-all duration-300 filter brightness-100"
                      style={{
                        width: "auto",
                        height: "auto",
                        maxWidth: "160px",
                        maxHeight: "80px"
                      }}
                    />
                  </motion.div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Indicador sutil de movimiento infinito */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 1 }}
          className="text-center mt-8"
        >
          <div className="inline-flex items-center gap-2 text-gray-500 text-sm">
            <div className="flex gap-1">
              <motion.div
                className="w-1 h-1 rounded-full bg-purple-400"
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 1.5, repeat: Infinity, delay: 0 }}
              />
              <motion.div
                className="w-1 h-1 rounded-full bg-purple-400"
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 1.5, repeat: Infinity, delay: 0.3 }}
              />
              <motion.div
                className="w-1 h-1 rounded-full bg-purple-400"
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 1.5, repeat: Infinity, delay: 0.6 }}
              />
            </div>
            <span>Y muchas más organizaciones</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}