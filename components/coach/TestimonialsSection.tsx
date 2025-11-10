"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import Image from "next/image";
import { Quote } from "lucide-react";

interface TestimonialProps {
  name: string;
  role: string;
  quote: string;
  image: string;
  stats: {
    [key: string]: string;
  };
}

export function TestimonialsSection({ testimonials }: { testimonials: TestimonialProps[] }) {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section className="relative py-32 overflow-hidden" id="testimonials">
      {/* Background con efecto de gradiente */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-purple-900/20 to-black" />
      
      <div className="container relative z-10 mx-auto px-4">
        <motion.div
          ref={ref}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : undefined}
          transition={{ duration: 1 }}
          className="space-y-20"
        >
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto">
            <motion.h2
              initial={{ y: 20 }}
              animate={inView ? { y: 0 } : undefined}
              transition={{ delay: 0.2 }}
              className="text-4xl md:text-5xl font-black mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500"
            >
              Historias de Éxito
            </motion.h2>
            <motion.p
              initial={{ y: 20 }}
              animate={inView ? { y: 0 } : undefined}
              transition={{ delay: 0.3 }}
              className="text-xl text-gray-300 leading-relaxed"
            >
              Conoce a algunos de los creadores que han transformado su presencia digital
            </motion.p>
          </div>

          {/* Testimonials Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : undefined}
                transition={{ delay: index * 0.1 + 0.4 }}
                className="group"
              >
                <div className="relative p-8 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 hover:border-purple-500/50 transition-all duration-500">
                  {/* Quote Icon */}
                  <div className="absolute -top-4 -left-4 w-8 h-8 rounded-full bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center">
                    <Quote className="w-4 h-4 text-white" />
                  </div>
                  
                  {/* Content */}
                  <div className="space-y-6">
                    <p className="text-gray-300 italic">
                      "{testimonial.quote}"
                    </p>
                    
                    {/* Author Info */}
                    <div className="flex items-center gap-4">
                      <div className="relative w-12 h-12 rounded-full overflow-hidden">
                        <Image
                          src={testimonial.image}
                          alt={testimonial.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div>
                        <h4 className="text-white font-medium">
                          {testimonial.name}
                        </h4>
                        <p className="text-gray-400 text-sm">
                          {testimonial.role}
                        </p>
                      </div>
                    </div>
                    
                    {/* Stats */}
                    <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10">
                      {Object.entries(testimonial.stats).map(([key, value]) => (
                        <div key={key} className="text-center">
                          <p className="text-2xl font-bold text-purple-400">
                            {value}
                          </p>
                          <p className="text-sm text-gray-400">
                            {key}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}