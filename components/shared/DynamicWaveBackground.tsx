"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";

// Agregar temporalmente para test
<div className="fixed top-0 left-0 w-20 h-20 bg-red-500 z-50" />

interface Particle {
  id: number;
  left: number;
  top: number;
  width: number;
  height: number;
  delay: number;
  duration: number;
}

export default function DynamicWaveBackground() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll();
  const [particles, setParticles] = useState<Particle[]>([]);

  // Generar partículas solo en el cliente para evitar hydration mismatch
  useEffect(() => {
    const generatedParticles: Particle[] = Array.from({ length: 8 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      width: 2 + Math.random() * 4,
      height: 2 + Math.random() * 4,
      delay: Math.random() * 5,
      duration: 8 + Math.random() * 4,
    }));
    setParticles(generatedParticles);
  }, []);

  // Transformaciones basadas en scroll para diferentes capas
  const wave1Y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const wave2Y = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);
  const wave3Y = useTransform(scrollYProgress, [0, 1], ["0%", "80%"]);
  const wave4Y = useTransform(scrollYProgress, [0, 1], ["0%", "-60%"]);
  
  const wave1Rotate = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const wave2Rotate = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const wave3Rotate = useTransform(scrollYProgress, [0, 1], [0, 240]);

  const wave1Scale = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1.2, 0.8]);
  const wave2Scale = useTransform(scrollYProgress, [0, 0.5, 1], [1, 0.9, 1.3]);

  return (
    <div 
      ref={containerRef}
      className="fixed inset-0 pointer-events-none overflow-hidden"
      style={{ zIndex: 0}}
    >
      {/* Capa base con gradiente sutil */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0a] via-[#0f0f1a] to-[#0a0a0a]" />

      {/* Onda 1 - Purple gradient más visible */}
      <motion.div
        className="absolute inset-0"
        style={{ 
          y: wave1Y, 
          rotate: wave1Rotate, 
          scale: wave1Scale 
        }}
      >
        <div 
          className="absolute w-[200%] h-[200%] -left-1/2 -top-1/2"
          style={{
            background: `radial-gradient(ellipse 80% 50% at 50% 50%, 
              rgba(139, 92, 246, 0.12) 0%, 
              rgba(139, 92, 246, 0.06) 30%, 
              transparent 70%)`,
            animation: 'wave1 20s ease-in-out infinite'
          }}
        />
      </motion.div>

      {/* Onda 2 - Blue gradient más visible */}
      <motion.div
        className="absolute inset-0"
        style={{ 
          y: wave2Y, 
          rotate: wave2Rotate, 
          scale: wave2Scale 
        }}
      >
        <div 
          className="absolute w-[180%] h-[180%] -right-1/4 -bottom-1/4"
          style={{
            background: `radial-gradient(ellipse 60% 80% at 70% 30%, 
              rgba(6, 182, 212, 0.10) 0%, 
              rgba(59, 130, 246, 0.06) 40%, 
              transparent 80%)`,
            animation: 'wave2 25s ease-in-out infinite reverse'
          }}
        />
      </motion.div>

      {/* Onda 3 - Pink gradient más visible */}
      <motion.div
        className="absolute inset-0"
        style={{ 
          y: wave3Y, 
          rotate: wave3Rotate 
        }}
      >
        <div 
          className="absolute w-[160%] h-[160%] -left-1/4 -bottom-1/3"
          style={{
            background: `radial-gradient(ellipse 90% 40% at 30% 70%, 
              rgba(236, 72, 153, 0.08) 0%, 
              rgba(168, 85, 247, 0.04) 50%, 
              transparent 90%)`,
            animation: 'wave3 30s ease-in-out infinite'
          }}
        />
      </motion.div>

      {/* Onda 4 - Cyan accent más visible */}
      <motion.div
        className="absolute inset-0"
        style={{ 
          y: wave4Y 
        }}
      >
        <div 
          className="absolute w-[140%] h-[140%] -right-1/3 -top-1/4"
          style={{
            background: `radial-gradient(ellipse 70% 60% at 80% 20%, 
              rgba(34, 211, 238, 0.06) 0%, 
              rgba(16, 185, 129, 0.04) 60%, 
              transparent 100%)`,
            animation: 'wave4 35s ease-in-out infinite reverse'
          }}
        />
      </motion.div>

      {/* Partículas flotantes - Solo se renderizan después de la hidratación */}
      {particles.map((particle: Particle) => (
        <motion.div
          key={particle.id}
          className="absolute"
          style={{
            left: `${particle.left}%`,
            top: `${particle.top}%`,
            width: `${particle.width}px`,
            height: `${particle.height}px`,
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, particle.left * 0.2 - 10, 0],
            opacity: [0.2, 0.8, 0.2],
            scale: [1, 1.5, 1],
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            delay: particle.delay,
            ease: "easeInOut"
          }}
        >
          <div 
            className="w-full h-full rounded-full"
            style={{
              background: `radial-gradient(circle, rgba(139, 92, 246, 0.6) 0%, transparent 100%)`
            }}
          />
        </motion.div>
      ))}

      {/* Efecto de mesh/grid sutil */}
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `
            linear-gradient(rgba(139, 92, 246, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(139, 92, 246, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
          animation: 'mesh 40s linear infinite'
        }}
      />

      {/* CSS Animations */}
      <style jsx>{`
        @keyframes wave1 {
          0%, 100% { 
            transform: translateX(0) translateY(0) rotate(0deg) scale(1);
          }
          25% { 
            transform: translateX(-10px) translateY(-20px) rotate(90deg) scale(1.1);
          }
          50% { 
            transform: translateX(10px) translateY(-10px) rotate(180deg) scale(0.9);
          }
          75% { 
            transform: translateX(-5px) translateY(15px) rotate(270deg) scale(1.05);
          }
        }

        @keyframes wave2 {
          0%, 100% { 
            transform: translateX(0) translateY(0) rotate(0deg);
          }
          33% { 
            transform: translateX(15px) translateY(-25px) rotate(-120deg);
          }
          66% { 
            transform: translateX(-20px) translateY(10px) rotate(-240deg);
          }
        }

        @keyframes wave3 {
          0%, 100% { 
            transform: translateX(0) translateY(0) scale(1);
          }
          50% { 
            transform: translateX(25px) translateY(-30px) scale(1.2);
          }
        }

        @keyframes wave4 {
          0%, 100% { 
            transform: translateX(0) translateY(0) rotate(0deg);
          }
          25% { 
            transform: translateX(-15px) translateY(20px) rotate(90deg);
          }
          50% { 
            transform: translateX(20px) translateY(-15px) rotate(180deg);
          }
          75% { 
            transform: translateX(-10px) translateY(25px) rotate(270deg);
          }
        }

        @keyframes mesh {
          0% { 
            transform: translateX(0) translateY(0);
          }
          100% { 
            transform: translateX(50px) translateY(50px);
          }
        }
      `}</style>
    </div>
  );
}