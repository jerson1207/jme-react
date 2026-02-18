import React from 'react';
import { motion } from "framer-motion";
import { Shield, Clock, Award, Users, CheckCircle2 } from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "Certified Technicians",
    description: "ASE-certified mechanics with years of hands-on experience across all vehicle makes and models."
  },
  {
    icon: Clock,
    title: "Same-Day Service",
    description: "Most services completed the same day. We value your time and get you back on the road quickly."
  },
  {
    icon: Award,
    title: "Quality Guarantee",
    description: "12-month/12,000-mile warranty on all repairs. We stand behind our work with confidence."
  },
  {
    icon: Users,
    title: "Transparent Pricing",
    description: "No hidden fees or surprise charges. Get detailed estimates before any work begins."
  }
];

const benefits = [
  "Free multi-point inspection",
  "Digital service reports",
  "Complimentary shuttle service",
  "Loaner vehicles available",
  "Evening & weekend hours",
  "Online appointment booking"
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <span className="text-blue-600 font-semibold text-sm tracking-wider uppercase">Why Choose Us</span>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mt-4 mb-6">
              Your Vehicle Deserves 
              <span className="text-blue-600"> The Best</span>
            </h2>
            <p className="text-xl text-slate-500 mb-10 leading-relaxed">
              We combine cutting-edge technology with old-fashioned customer service 
              to deliver an automotive care experience that exceeds expectations.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 mb-10">
              {benefits.map((benefit, i) => (
                <motion.div
                  key={benefit}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-center gap-3"
                >
                  <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0" />
                  <span className="text-slate-700">{benefit}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right - Feature Cards */}
          <div className="grid sm:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="p-6 rounded-2xl bg-slate-50 hover:bg-slate-100 transition-colors duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">{feature.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}