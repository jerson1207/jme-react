import React from 'react';
import { motion } from "framer-motion";

export default function TeamMember({ name, role, image, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="group text-center"
    >
      <div className="relative mb-4 overflow-hidden rounded-2xl">
        <img 
          src={image} 
          alt={name}
          className="w-full aspect-square object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>
      <h3 className="text-lg font-semibold text-slate-900">{name}</h3>
      <p className="text-slate-500">{role}</p>
    </motion.div>
  );
}