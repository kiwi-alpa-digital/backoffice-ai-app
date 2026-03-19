"use client";

import React from "react";
import { motion } from "framer-motion";

const testimonials = [
  {
    text: "Antes dedicaba 2 horas cada semana a esto. Ahora subo las fotos y ya está. Me ahorro 8 horas al mes.",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    name: "María Rodríguez",
    role: "Diseñadora freelance",
  },
  {
    text: "Mi gestoría me pedía los mismos datos 3 veces. Ahora les llega todo solo y me cobra menos.",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    name: "Javier López",
    role: "Consultor independiente",
  },
  {
    text: "El año pasado me gasté 600€ en software que apenas usé. Esto es diferente: funciona de verdad.",
    image: "https://randomuser.me/api/portraits/women/68.jpg",
    name: "Ana Martínez",
    role: "Coach profesional",
  },
  {
    text: "Lo mejor es que aprendre de mis correcciones. Al principio revisaba todo, ahora casi nunca.",
    image: "https://randomuser.me/api/portraits/men/75.jpg",
    name: "Carlos Ruiz",
    role: "Programador autónomo",
  },
  {
    text: "Me encantó que sea gratis para siempre. Puedo usarlo sin compromiso y decidir después.",
    image: "https://randomuser.me/api/portraits/women/90.jpg",
    name: "Laura Sánchez",
    role: "Fotógrafa freelance",
  },
  {
    text: "Compatible con ContaPlus, que es lo que usa mi gestoría. No tuve que cambiar nada.",
    image: "https://randomuser.me/api/portraits/men/60.jpg",
    name: "Pablo Torres",
    role: "Abogado autónomo",
  },
  {
    text: "Las trimestrales ya no me pillan por sorpresa. La app me avisa con tiempo de lo que debo.",
    image: "https://randomuser.me/api/portraits/women/55.jpg",
    name: "Elena Navarro",
    role: "Consultora de marketing",
  },
  {
    text: "Soy muy mala con los números. Esto me lo pone fácil. Subo la factura y ya está.",
    image: "https://randomuser.me/api/portraits/women/22.jpg",
    name: "Sofía Gil",
    role: "Diseñadora de interiores",
  },
  {
    text: "Lo recomiendo a cualquiera que esté cansado de perder tiempo con facturas.",
    image: "https://randomuser.me/api/portraits/men/45.jpg",
    name: "Miguel Ángel Cruz",
    role: "Arquitecto técnico",
  },
];

const firstColumn = testimonials.slice(0, 3);
const secondColumn = testimonials.slice(3, 6);
const thirdColumn = testimonials.slice(6, 9);

function TestimonialCard({ t }: { t: Testimonial }) {
  return (
    <div className="p-8 rounded-2xl border border-white/[0.06] bg-white/[0.02] shadow-lg max-w-sm w-full">
      <p className="text-gray-300 leading-relaxed text-sm mb-6">"{t.text}"</p>
      <div className="flex items-center gap-3">
        <img
          width={40}
          height={40}
          src={t.image}
          alt={t.name}
          className="h-10 w-10 rounded-full object-cover"
        />
        <div className="flex flex-col">
          <div className="font-medium tracking-tight text-sm text-white">{t.name}</div>
          <div className="text-gray-500 text-xs">{t.role}</div>
        </div>
      </div>
    </div>
  );
}

type Testimonial = {
  text: string;
  image: string;
  name: string;
  role: string;
};

export function TestimonialsColumn({
  testimonials,
  className,
  duration = 15,
}: {
  testimonials: Testimonial[];
  className?: string;
  duration?: number;
}) {
  return (
    <div className={className}>
      <motion.div
        animate={{ translateY: "-50%" }}
        transition={{
          duration,
          repeat: Infinity,
          ease: "linear",
          repeatType: "loop",
        }}
        className="flex flex-col gap-6"
      >
        {[...new Array(2)].fill(0).map((_, index) => (
          <React.Fragment key={index}>
            {testimonials.map((t) => (
              <TestimonialCard key={`${t.name}-${index}`} t={t} />
            ))}
          </React.Fragment>
        ))}
      </motion.div>
    </div>
  );
}

export function TestimonialsSection() {
  return (
    <section className="py-24 overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center justify-center max-w-xl mx-auto mb-16 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Lo que dicen autónomos
          </h2>
          <p className="text-gray-400 text-lg">
            De personas reales que ya se han desecho de sus hojas de cálculo.
          </p>
        </motion.div>

        <div
          className="flex justify-center gap-6 mt-10"
          style={{
            maskImage: "linear-gradient(to bottom, transparent, black 15%, black 85%, transparent)",
            overflow: "hidden",
          }}
        >
          <TestimonialsColumn testimonials={firstColumn} duration={20} className="hidden md:block" />
          <TestimonialsColumn testimonials={secondColumn} duration={25} className="hidden lg:block" />
          <TestimonialsColumn testimonials={thirdColumn} duration={22} />
        </div>
      </div>
    </section>
  );
}
