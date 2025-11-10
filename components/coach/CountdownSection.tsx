"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useEffect, useState } from "react";
import { Clock, Calendar, Users, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const COHORT_START_DATE = "2024-02-20T00:00:00"; // Ajusta a la fecha real
const MAX_STUDENTS = 20;
const CURRENT_STUDENTS = 14;

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export function CountdownSection() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = new Date(COHORT_START_DATE).getTime() - new Date().getTime();
      
      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60)
        });
      }
    };

    const timer = setInterval(calculateTimeLeft, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative py-20 overflow-hidden">
      <div className="container relative z-10 mx-auto px-4">
        <motion.div
          ref={ref}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : undefined}
          transition={{ duration: 1 }}
          className="max-w-5xl mx-auto"
        >
          {/* Next Cohort Info */}
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : undefined}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-lg px-4 py-2 rounded-full mb-6"
            >
              <Calendar className="w-4 h-4 text-purple-400" />
              <span className="text-sm font-medium text-purple-200">
                Plazas Limitadas - Inscripciones Abiertas
              </span>
            </motion.div>
          </div>

          {/* Countdown Grid */}
          <div className="grid grid-cols-4 gap-4 mb-16">
            {Object.entries(timeLeft).map(([key, value], index) => (
              <motion.div
                key={key}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : undefined}
                transition={{ delay: index * 0.1 + 0.4 }}
                className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 text-center"
              >
                <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                  {value.toString().padStart(2, '0')}
                </div>
                <div className="text-sm text-gray-400 capitalize">{key}</div>
              </motion.div>
            ))}
          </div>

          {/* Available Spots */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : undefined}
            transition={{ delay: 0.8 }}
            className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 text-center"
          >
            <div className="flex items-center justify-center gap-4 mb-6">
              <Users className="w-6 h-6 text-purple-400" />
              <span className="text-xl text-white">
                {MAX_STUDENTS - CURRENT_STUDENTS} lugares disponibles de {MAX_STUDENTS}
              </span>
            </div>
            
            {/* Progress Bar */}
            <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden mb-8">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${(CURRENT_STUDENTS / MAX_STUDENTS) * 100}%` }}
                transition={{ delay: 1, duration: 1 }}
                className="h-full bg-gradient-to-r from-purple-500 to-blue-500"
              />
            </div>

            <Button
              size="lg"
              className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-8 py-6 text-lg rounded-full group"
              onClick={() => window.location.href = "#pricing"}
            >
              Reserva tu Lugar Ahora
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}