import React from 'react';
import { motion } from "framer-motion";
import TestimonialCard from './TestimonialCard';

const testimonials = [
  {
    name: "Michael Chen",
    role: "BMW Owner",
    content: "Exceptional service! They diagnosed an issue that two other shops missed. My car runs better than ever. Highly recommend their diagnostic expertise.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop"
  },
  {
    name: "Sarah Johnson",
    role: "Honda Owner",
    content: "Finally found a shop I can trust. Transparent pricing, friendly staff, and they always explain what needs to be done. My whole family brings their cars here now.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop"
  },
  {
    name: "David Martinez",
    role: "Ford Owner",
    content: "Quick turnaround on my brake service. The online booking was convenient and they even offered a shuttle. Will definitely be back for all my car needs.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop"
  }
];

export default function TestimonialsSection() {
  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-blue-600 font-semibold text-sm tracking-wider uppercase">Testimonials</span>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mt-4 mb-6">
            What Our Customers Say
          </h2>
          <p className="text-xl text-slate-500 max-w-2xl mx-auto">
            Don't just take our word for it. Here's what vehicle owners 
            have to say about their experience with us.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={testimonial.name} {...testimonial} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}