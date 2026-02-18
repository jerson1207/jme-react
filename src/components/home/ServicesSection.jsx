import React from 'react';
import { motion } from "framer-motion";
import ServiceCard from './ServiceCard';
import { 
  Droplets, 
  CircleDot, 
  Gauge, 
  Thermometer, 
  Cog, 
  Wrench,
  Car,
  Zap
} from "lucide-react";

const services = [
  {
    icon: Droplets,
    title: "Oil Change",
    description: "Premium synthetic oil change with filter replacement and multi-point inspection.",
    price: "₱2,000"
  },
  {
    icon: CircleDot,
    title: "Brake Service",
    description: "Complete brake inspection, pad replacement, rotor resurfacing, and fluid flush.",
    price: "₱3129"
  },
  {
    icon: Car,
    title: "Tire Service",
    description: "Rotation, balancing, alignment, and new tire installation with warranty.",
    price: "₱425"
  },
  {
    icon: Gauge,
    title: "Engine Diagnostics",
    description: "Advanced computer diagnostics to identify and resolve check engine issues.",
    price: "₱389"
  },
  {
    icon: Thermometer,
    title: "A/C Service",
    description: "Full system inspection, refrigerant recharge, and leak detection.",
    price: "₱199"
  },
  {
    icon: Cog,
    title: "Transmission",
    description: "Fluid change, filter replacement, and complete transmission service.",
    price: "₱3149"
  },
  {
    icon: Wrench,
    title: "General Maintenance",
    description: "Scheduled maintenance to keep your vehicle running at peak performance.",
    price: "₱179"
  },
  {
    icon: Zap,
    title: "Battery & Electrical",
    description: "Battery testing, replacement, and full electrical system diagnostics.",
    price: "₱539"
  }
];

export default function ServicesSection() {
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
          <span className="text-blue-600 font-semibold text-sm tracking-wider uppercase">Our Services</span>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mt-4 mb-6">
            Complete Auto Care Solutions
          </h2>
          <p className="text-xl text-slate-500 max-w-2xl mx-auto">
            From routine maintenance to complex repairs, our certified technicians 
            have you covered with quality service at transparent prices.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <ServiceCard key={service.title} {...service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}