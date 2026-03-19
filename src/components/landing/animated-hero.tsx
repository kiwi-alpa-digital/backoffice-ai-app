"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";

const rotatingWords = ["la gestoría", "las facturas", "las trimestrales", "al papeleo"];

function RotatingWord() {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setIndex((i) => (i + 1) % rotatingWords.length);
        setVisible(true);
      }, 300);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence mode="wait">
      <motion.span
        key={index}
        initial={{ opacity: 0, y: 30 }}
        animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: -30 }}
        exit={{ opacity: 0, y: -30 }}
        transition={{ type: "spring", stiffness: 90, damping: 14 }}
        className="inline-block bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent"
      >
        {rotatingWords[index]}
      </motion.span>
    </AnimatePresence>
  );
}

export function Hero({ onOpenModal }: { onOpenModal: () => void }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 40, damping: 15 });
  const springY = useSpring(mouseY, { stiffness: 40, damping: 15 });
  const glowX = useTransform(springX, [-0.5, 0.5], ["-20%", "20%"]);
  const glowY = useTransform(springY, [-0.5, 0.5], ["-20%", "20%"]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative h-screen w-full overflow-hidden bg-gray-950"
    >
      {/* Background image with overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&q=80')",
        }}
      >
        {/* Layered gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/85 to-gray-950/60" />
        <div className="absolute inset-0 bg-gradient-to-r from-gray-950/80 to-transparent" />
        {/* Animated glow following cursor */}
        <motion.div
          className="absolute top-0 left-0 w-[600px] h-[600px] rounded-full pointer-events-none"
          style={{
            background: "radial-gradient(circle, rgba(37,99,235,0.25) 0%, transparent 70%)",
            x: glowX,
            y: glowY,
            transform: "translate(-50%, -50%)",
          }}
        />
        <motion.div
          className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full pointer-events-none"
          style={{
            background: "radial-gradient(circle, rgba(13,148,136,0.2) 0%, transparent 70%)",
            x: useTransform(springX, [-0.5, 0.5], ["50%", "-50%"]),
            y: useTransform(springY, [-0.5, 0.5], ["50%", "-50%"]),
            transform: "translate(-50%, -50%)",
          }}
        />
      </div>

      {/* Content — bottom aligned */}
      <div className="relative z-10 flex h-full items-end pb-16 lg:pb-24">
        <div className="container mx-auto px-4 w-full">
          <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-12">

            {/* LEFT — Headline + CTA */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="flex-1 max-w-2xl"
            >
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-950/60 border border-blue-800/40 rounded-full text-sm text-blue-300 font-medium mb-8 backdrop-blur-sm">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500" />
                </span>
                Beta — {127} autónomos apuntados
              </div>

              {/* Headline */}
              <h1 className="text-5xl md:text-7xl lg:text-7xl xl:text-8xl font-bold tracking-tighter leading-[1.0] mb-6">
                <span className="text-white">Dile adiós al</span>
                <br />
                <RotatingWord />
              </h1>

              {/* Subheadline */}
              <p className="text-lg md:text-xl text-gray-400 leading-relaxed mb-10 max-w-lg">
                Sube tus facturas. La IA las procesa, categoriza y manda todo a tu gestoría.
                <span className="text-gray-200 font-medium"> Tú solo apruebas.</span>
              </p>

              {/* Stats */}
              <div className="flex gap-10">
                {[
                  { value: "5 min", label: "por factura" },
                  { value: "99.2%", label: "precisión IA" },
                  { value: "0€", label: "coste oculto" },
                ].map((s, i) => (
                  <div key={i}>
                    <div className="text-2xl font-bold text-blue-400">{s.value}</div>
                    <div className="text-xs text-gray-500 mt-0.5">{s.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* RIGHT — Social proof + CTA */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="flex-shrink-0 flex flex-col items-start lg:items-end gap-8 w-full lg:w-auto"
            >
              {/* Social proof */}
              <div className="flex items-center gap-4">
                <div className="flex -space-x-2">
                  {["44.jpg", "32.jpg", "68.jpg", "75.jpg"].map((img, i) => (
                    <img
                      key={i}
                      width={40}
                      height={40}
                      src={`https://randomuser.me/api/portraits/women/${img}`}
                      className="w-10 h-10 rounded-full border-2 border-gray-900 object-cover"
                      alt=""
                    />
                  ))}
                </div>
                <div className="flex flex-col">
                  <span className="text-sm font-semibold text-white">127 autónomos</span>
                  <span className="text-xs text-gray-500">ya lo usan en beta</span>
                </div>
              </div>

              {/* CTA — split pill style from DOCX */}
              <button
                onClick={onOpenModal}
                className="group flex items-center cursor-pointer"
              >
                <span className="rounded-full bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white transition-all duration-500 group-hover:bg-blue-700">
                  Empezar ahora
                </span>
                <div className="relative w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center text-white transition-all duration-500 overflow-hidden group-hover:bg-blue-700 group-hover:w-14">
                  <ArrowUpRight className="absolute h-5 w-5 transition-all duration-500 group-hover:translate-x-3 group-hover:-translate-y-3" />
                  <ArrowUpRight className="absolute h-5 w-5 transition-all duration-500 -translate-x-10 -translate-y-10 group-hover:translate-x-0 group-hover:translate-y-0" />
                </div>
              </button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
