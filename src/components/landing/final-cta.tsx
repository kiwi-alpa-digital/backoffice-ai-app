"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function FinalCTA({ onOpenModal }: { onOpenModal: () => void }) {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900" />
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900/30 via-transparent to-teal-900/20" />

      <div className="relative z-10 max-w-4xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center justify-center text-center rounded-3xl py-16 px-8 md:py-20 md:px-16"
          style={{
            background: "linear-gradient(135deg, rgba(30,64,175,0.4) 0%, rgba(13,148,136,0.3) 50%, rgba(30,64,175,0.4) 100%)",
            border: "1px solid rgba(59,130,246,0.2)",
          }}
        >
          {/* Community badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="flex items-center gap-3 px-4 py-2 rounded-full backdrop-blur-md mb-8"
            style={{ background: "rgba(59,130,246,0.1)", border: "1px solid rgba(59,130,246,0.3)" }}
          >
            <div className="flex items-center">
              {["44.jpg", "32.jpg", "68.jpg", "75.jpg"].map((img, i) => (
                <img
                  key={i}
                  width={28}
                  height={28}
                  src={`https://randomuser.me/api/portraits/women/${img}`}
                  className="w-7 h-7 rounded-full border-2 border-gray-900 object-cover"
                  alt=""
                  style={{ marginLeft: i > 0 ? "-8px" : "0" }}
                />
              ))}
              <img
                width={28}
                height={28}
                src="https://randomuser.me/api/portraits/men/32.jpg"
                className="w-7 h-7 rounded-full border-2 border-gray-900 object-cover"
                alt=""
                style={{ marginLeft: "-8px" }}
              />
            </div>
            <span className="text-sm font-medium text-blue-200 ml-2">
              Únete a los {127}+ autónomos que ya lo usan
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15, duration: 0.7 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold max-w-2xl leading-tight"
          >
            <span className="text-white">Tu siguiente factura no tiene por qué </span>
            <br />
            <span className="bg-gradient-to-r from-blue-300 to-blue-500 bg-clip-text text-transparent">
              tardar 10 minutos.
            </span>
          </motion.h2>

          {/* Sub */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.25, duration: 0.6 }}
            className="text-gray-400 text-lg mt-4 max-w-md"
          >
            Empieza gratis. Sin compromiso. En 30 segundos tienes tu primera factura procesada.
          </motion.p>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.35, duration: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 mt-10"
          >
            <button
              onClick={onOpenModal}
              className="group flex items-center gap-0 cursor-pointer"
            >
              <span className="rounded-full bg-blue-600 px-8 py-4 text-base font-semibold text-white transition-all duration-500 group-hover:bg-blue-500 shadow-lg shadow-blue-600/30">
                Empezar ahora — gratis
              </span>
              <div className="relative w-14 h-14 rounded-full bg-blue-600 flex items-center justify-center text-white transition-all duration-500 overflow-hidden group-hover:bg-blue-500">
                <ArrowRight className="w-5 h-5 absolute transition-all duration-500 group-hover:translate-x-2 group-hover:-translate-y-2" />
                <ArrowRight className="w-5 h-5 absolute transition-all duration-500 -translate-x-10 -translate-y-10 group-hover:translate-x-0 group-hover:translate-y-0" />
              </div>
            </button>

            <button
              className="rounded-full px-8 py-4 text-base font-semibold text-white transition-all duration-300"
              style={{ background: "rgba(59,130,246,0.1)", border: "1px solid rgba(59,130,246,0.3)" }}
              onClick={() => document.getElementById("como-funciona")?.scrollIntoView({ behavior: "smooth" })}
            >
              Ver cómo funciona
            </button>
          </motion.div>

          {/* Micro trust */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="text-gray-600 text-xs mt-6"
          >
            Sin tarjeta · Sin compromiso · Cancela cuando quieras
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
