import React from 'react';
import { motion } from "framer-motion";
import {
  Droplets, CircleDot, Gauge, Thermometer, Cog, Wrench, Car, Zap, CheckCircle2, ArrowRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import Footer from '@/components/home/Footer';

const services = [
  {
    icon: Droplets,
    title: "Oil Change",
    price: "₱49",
    description: "Premium synthetic oil change with filter replacement and multi-point inspection.",
    details: [
      "Full synthetic or conventional oil options",
      "New oil filter replacement",
      "Tire pressure check",
      "Multi-point visual inspection",
      "Top off all fluid levels",
      "Ready in under 30 minutes",
    ],
    color: "from-amber-400 to-orange-500",
  },
  {
    icon: CircleDot,
    title: "Brake Service",
    price: "₱129",
    description: "Complete brake inspection, pad replacement, rotor resurfacing, and fluid flush.",
    details: [
      "Full brake system inspection",
      "Brake pad replacement (all 4 wheels)",
      "Rotor resurfacing or replacement",
      "Brake fluid flush & refill",
      "Caliper inspection",
      "Road test after service",
    ],
    color: "from-red-400 to-red-600",
  },
  {
    icon: Car,
    title: "Tire Service",
    price: "₱25",
    description: "Rotation, balancing, alignment, and new tire installation with warranty.",
    details: [
      "Tire rotation (all 4 tires)",
      "Wheel balancing",
      "Alignment check & adjustment",
      "Tread depth measurement",
      "Tire pressure adjustment",
      "New tire installation available",
    ],
    color: "from-slate-500 to-slate-700",
  },
  {
    icon: Gauge,
    title: "Engine Diagnostics",
    price: "₱89",
    description: "Advanced computer diagnostics to identify and resolve check engine issues.",
    details: [
      "OBD-II diagnostic scan",
      "Check engine light analysis",
      "Live sensor data review",
      "Detailed written report",
      "Repair estimate provided",
      "Reset codes after repair",
    ],
    color: "from-yellow-400 to-yellow-600",
  },
  {
    icon: Thermometer,
    title: "A/C Service",
    price: "₱99",
    description: "Full system inspection, refrigerant recharge, and leak detection.",
    details: [
      "A/C system performance test",
      "Refrigerant recharge",
      "Leak detection & repair",
      "Compressor inspection",
      "Cabin air filter replacement",
      "Vent temperature verification",
    ],
    color: "from-cyan-400 to-blue-500",
  },
  {
    icon: Cog,
    title: "Transmission",
    price: "₱149",
    description: "Fluid change, filter replacement, and complete transmission service.",
    details: [
      "Transmission fluid drain & refill",
      "Filter replacement",
      "Pan gasket inspection",
      "Shift quality test",
      "External seal inspection",
      "Fluid condition analysis",
    ],
    color: "from-purple-400 to-purple-600",
  },
  {
    icon: Wrench,
    title: "General Maintenance",
    price: "₱79",
    description: "Scheduled maintenance to keep your vehicle running at peak performance.",
    details: [
      "30/60/90k mile service",
      "Air filter replacement",
      "Spark plug inspection",
      "Belts & hoses check",
      "Battery load test",
      "Full fluid level check",
    ],
    color: "from-green-400 to-green-600",
  },
  {
    icon: Zap,
    title: "Battery & Electrical",
    price: "₱39",
    description: "Battery testing, replacement, and full electrical system diagnostics.",
    details: [
      "Battery load & voltage test",
      "Alternator output check",
      "Starter draw test",
      "Battery terminal cleaning",
      "Battery replacement available",
      "Electrical system scan",
    ],
    color: "from-blue-400 to-indigo-600",
  },
];

function ServiceDetailCard({ service, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: (index % 4) * 0.1 }}
      viewport={{ once: true }}
      className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-lg transition-shadow duration-300"
    >
      <div className={`bg-gradient-to-br ${service.color} p-6`}>
        <div className="flex items-center justify-between">
          <div className="w-14 h-14 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
            <service.icon className="w-7 h-7 text-white" />
          </div>
          <div className="text-right">
            <div className="text-white/70 text-xs font-medium">Starting from</div>
            <div className="text-white text-3xl font-bold">{service.price}</div>
          </div>
        </div>
        <h3 className="text-xl font-bold text-white mt-4">{service.title}</h3>
        <p className="text-white/80 text-sm mt-1">{service.description}</p>
      </div>

      <div className="p-6">
        <h4 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4">What's Included</h4>
        <ul className="space-y-2 mb-6">
          {service.details.map((detail) => (
            <li key={detail} className="flex items-center gap-2 text-slate-600 text-sm">
              <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0" />
              {detail}
            </li>
          ))}
        </ul>
        <Link to={createPageUrl('Contact')}>
          <Button className="text-white w-full bg-slate-900 hover:bg-slate-700">
            Book This Service <ArrowRight className="w-4 h-4 ml-1" />
          </Button>
        </Link>
      </div>
    </motion.div>
  );
}

export default function Services() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero */}
      <section className="pt-32 pb-16 bg-slate-900">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="text-blue-400 font-semibold text-sm tracking-wider uppercase">What We Offer</span>
            <h1 className="text-4xl md:text-5xl font-bold text-white mt-4 mb-6">Our Services</h1>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto">
              Transparent pricing, certified technicians, and quality parts — 
              everything your vehicle needs under one roof.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <ServiceDetailCard key={service.title} service={service} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-blue-600">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-3xl font-bold text-white mb-4">Not sure what you need?</h2>
            <p className="text-blue-100 text-lg mb-8">
              Our technicians will inspect your vehicle and recommend the right service.
            </p>
            <Link to={createPageUrl('Contact')}>
              <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50 rounded-xl px-8">
                Contact Us Today
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}