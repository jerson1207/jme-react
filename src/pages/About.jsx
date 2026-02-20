import React from 'react';
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { 
  Shield, 
  Award, 
  Users, 
  Target,
  CheckCircle2,
  ArrowRight
} from "lucide-react";
import TeamMember from '@/components/about/TeamMember';
import Footer from '@/components/home/Footer';

const values = [
  {
    icon: Shield,
    title: "Integrity",
    description: "We believe in honest, transparent service. No hidden fees, no unnecessary repairs—just straightforward solutions."
  },
  {
    icon: Award,
    title: "Excellence",
    description: "We strive for perfection in every repair. Our ASE-certified technicians bring expertise and precision to every job."
  },
  {
    icon: Users,
    title: "Customer First",
    description: "Your satisfaction is our priority. We listen, communicate clearly, and go above and beyond to exceed expectations."
  },
  {
    icon: Target,
    title: "Innovation",
    description: "We invest in the latest diagnostic tools and training to stay ahead of automotive technology advancements."
  }
];

const team = [
  {
    name: "James Anderson",
    role: "Founder & Master Technician",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop"
  },
  {
    name: "Maria Rodriguez",
    role: "Service Manager",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop"
  },
  {
    name: "David Kim",
    role: "Lead Diagnostics Specialist",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop"
  },
  {
    name: "Sarah Thompson",
    role: "Customer Relations",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop"
  }
];

const milestones = [
  { year: "2026", title: "Future Vision", description: "Continue serving Bacolod with excellence" },
  { year: "2023", title: "20 Years", description: "Two decades of trusted service" },
  { year: "2018", title: "Team Growth", description: "Expanded staff and services" },
  { year: "2010", title: "Recognition", description: "Community trusted our service" },
  { year: "2006", title: "Expansion", description: "Added more service bays" },
  { year: "2003", title: "Founded", description: "Local auto service in Bacolod" }
];

export default function About() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative pt-32 pb-24 bg-slate-900 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img 
            src="https://images.unsplash.com/photo-1625047509248-ec889cbff17f?w=1920&q=80"
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/95 to-slate-900/80" />
        
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <span className="text-blue-400 font-semibold text-sm tracking-wider uppercase">About Us</span>
            <h1 className="text-4xl md:text-6xl font-bold text-white mt-4 mb-6">
              Driven by Passion,
              <span className="text-blue-400"> Fueled by Trust</span>
            </h1>
            <p className="text-xl text-slate-300 leading-relaxed">
              For over 15 years, AutoCare Pro has been the trusted choice for automotive 
              service in our community. We combine old-fashioned values with cutting-edge 
              technology to deliver exceptional results.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <span className="text-blue-600 font-semibold text-sm tracking-wider uppercase">Our Story</span>
              <h2 className="text-4xl font-bold text-slate-900 mt-4 mb-6">
                From Humble Beginnings to Industry Leaders
              </h2>
              <div className="space-y-4 text-slate-600 leading-relaxed">
                <p>
                  AutoCare Pro was founded in 2008 by James Anderson, a master technician 
                  with a vision: to create an auto shop where customers could trust they were 
                  getting honest advice and quality service.
                </p>
                <p>
                  What started as a small two-bay garage has grown into a full-service 
                  automotive center with state-of-the-art equipment and a team of certified 
                  professionals. But no matter how much we've grown, our core values remain 
                  the same.
                </p>
                <p>
                  Today, we're proud to serve thousands of customers annually, maintaining 
                  a 98% satisfaction rate and building relationships that span generations.
                </p>
              </div>

              <div className="flex flex-wrap gap-8 mt-10">
                {[
                  { value: "15+", label: "Years Experience" },
                  { value: "50K+", label: "Vehicles Serviced" },
                  { value: "20+", label: "Team Members" }
                ].map((stat) => (
                  <div key={stat.label}>
                    <div className="text-3xl font-bold text-blue-600">{stat.value}</div>
                    <div className="text-slate-500 text-sm">{stat.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img 
                src="https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=800&q=80"
                alt="Auto shop"
                className="rounded-2xl shadow-xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-blue-600 text-white p-6 rounded-2xl shadow-lg">
                <div className="text-3xl font-bold">98%</div>
                <div className="text-blue-100 text-sm">Customer Satisfaction</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-blue-600 font-semibold text-sm tracking-wider uppercase">Our Values</span>
            <h2 className="text-4xl font-bold text-slate-900 mt-4 mb-6">
              What Drives Us Every Day
            </h2>
            <p className="text-xl text-slate-500 max-w-2xl mx-auto">
              Our values aren't just words on a wall—they guide every decision we make 
              and every interaction we have with our customers.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-8 shadow-sm"
              >
                <div className="w-14 h-14 rounded-xl bg-blue-100 flex items-center justify-center mb-6">
                  <value.icon className="w-7 h-7 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-3">{value.title}</h3>
                <p className="text-slate-500 leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-blue-600 font-semibold text-sm tracking-wider uppercase">Our Journey</span>
            <h2 className="text-4xl font-bold text-slate-900 mt-4">
              Key Milestones
            </h2>
          </motion.div>

          <div className="flex flex-wrap justify-center gap-4">
            {milestones.map((milestone, index) => (
              <motion.div
                key={milestone.year}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-slate-50 rounded-2xl p-6 w-full sm:w-auto sm:min-w-[200px]"
              >
                <div className="text-2xl font-bold text-blue-600 mb-2">{milestone.year}</div>
                <div className="font-semibold text-slate-900 mb-1">{milestone.title}</div>
                <div className="text-sm text-slate-500">{milestone.description}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      {/* <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-blue-600 font-semibold text-sm tracking-wider uppercase">Our Team</span>
            <h2 className="text-4xl font-bold text-slate-900 mt-4 mb-6">
              Meet the Experts
            </h2>
            <p className="text-xl text-slate-500 max-w-2xl mx-auto">
              Our team of certified professionals brings decades of combined experience 
              and a genuine passion for automotive excellence.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <TeamMember key={member.name} {...member} index={index} />
            ))}
          </div>
        </div>
      </section> */}

   {/* Mission & Vision Styled Like Values Section */}
<section className="py-24 bg-slate-50">
  <div className="max-w-7xl mx-auto px-6">
    {/* Header */}
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="text-center mb-16"
    >
      <span className="text-blue-600 font-semibold text-sm tracking-wider uppercase">
        Our  Mission & Vision
      </span>
      <h2 className="text-4xl font-bold text-slate-900 mt-4 mb-6">
        Driving Excellence, Building Trust
      </h2>
      <p className="text-xl text-slate-500 max-w-2xl mx-auto">
        We are committed to putting our customers first while striving to become the most trusted and preferred automotive service provider in the Philippines.
      </p>
    </motion.div>

    {/* Cards Grid */}
    <div className="grid md:grid-cols-2 gap-8">
      {/* Mission Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0 }}
        viewport={{ once: true }}
        className="bg-white rounded-2xl p-8 shadow-sm"
      >
        <h3 className="text-xl font-semibold text-slate-900 mb-3">Our Mission</h3>
        <p className="text-slate-500 leading-relaxed">
          We put our customers first by delivering honest, reliable, and high-quality automotive air-conditioning and motor services. Through skilled expertise, modern equipment, and integrity in every job, we build lasting relationships founded on trust, care, and satisfaction.
        </p>
      </motion.div>

      {/* Vision Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        viewport={{ once: true }}
        className="bg-white rounded-2xl p-8 shadow-sm"
      >
        <h3 className="text-xl font-semibold text-slate-900 mb-3">Our Vision</h3>
        <p className="text-slate-500 leading-relaxed">
          JME Car Aircon and Motor Services envisions becoming the preferred service provider in the Philippines by continuously acquiring the latest high-caliber resources and equipment. We uphold our responsibility to the community and to God Almighty while providing services that exceed expectations.
        </p>
      </motion.div>
    </div>
  </div>
</section>
          

      {/* CTA Section */}
      <section className="py-24 bg-slate-900">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-white mb-6">
              Ready to Experience the Difference?
            </h2>
            <p className="text-xl text-slate-400 mb-10">
              Join thousands of satisfied customers who trust AutoCare Pro with their vehicles.
            </p>
            <Link to={createPageUrl('Home')}>
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 px-8 py-6 text-lg rounded-xl">
                Book Your Appointment
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}