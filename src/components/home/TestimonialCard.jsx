import React from 'react';
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

export default function TestimonialCard({ name, role, content, rating, image, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="relative bg-white rounded-2xl p-8 shadow-sm border border-slate-100"
    >
      <Quote className="absolute top-6 right-6 w-10 h-10 text-blue-100" />
      
      <div className="flex gap-1 mb-4">
        {[...Array(5)].map((_, i) => (
          <Star 
            key={i} 
            className={`w-5 h-5 ${i < rating ? 'text-yellow-400 fill-yellow-400' : 'text-slate-200'}`} 
          />
        ))}
      </div>
      
      <p className="text-slate-600 leading-relaxed mb-6">{content}</p>
      
      <div className="flex items-center gap-4">
        <img 
          src={image} 
          alt={name}
          className="w-12 h-12 rounded-full object-cover"
        />
        <div>
          <div className="font-semibold text-slate-900">{name}</div>
          <div className="text-sm text-slate-500">{role}</div>
        </div>
      </div>
    </motion.div>
  );
}