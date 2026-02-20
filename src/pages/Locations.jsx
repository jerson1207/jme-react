import React from 'react';
import { motion } from "framer-motion";
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { MapPin, Phone, Clock, Navigation } from "lucide-react";
import { Button } from "@/components/ui/button";
import Footer from '@/components/home/Footer';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default marker icon
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const locations = [
  {
    name: "Iloilo Location",
    address: "Dungon A Jaro Iloilo City Near Dungon A gym",
    phone: "1-800-AUTO-FIX",
    hours: "Mon-Fri: 8AM-8PM, Sat-Sun: 9AM-6PM",
    coordinates: [10.729821821041183, 122.54383059362338],
    description: "Our flagship 10-bay facility with full diagnostic capabilities"
  },
  {
    name: "Bacolod Branch",
    address: "Dona Ceferina III Lacson St. Mandalagan, Bacolod City",
    phone: "1-800-AUTO-GO",
    hours: "Mon-Fri: 7AM-7PM, Sat: 8AM-5PM",
    coordinates: [10.697242831514515, 122.96142617729319],
    description: "Convenient downtown location for quick services and oil changes"
  }
];

function LocationCard({ location, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="bg-white rounded-2xl shadow-lg overflow-hidden"
    >
      <div className="h-[300px]">
        <MapContainer 
          center={location.coordinates} 
          zoom={14} 
          style={{ height: '100%', width: '100%' }}
          scrollWheelZoom={false}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <Marker position={location.coordinates}>
            <Popup>
              <strong>{location.name}</strong><br />
              {location.address}
            </Popup>
          </Marker>
        </MapContainer>
      </div>
      
      <div className="p-6">
        <h3 className="text-xl font-bold text-slate-900 mb-2">{location.name}</h3>
        <p className="text-slate-500 text-sm mb-4">{location.description}</p>
        
        <div className="space-y-3 mb-6">
          <div className="flex items-start gap-3">
            <MapPin className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <span className="text-slate-600">{location.address}</span>
          </div>
          <div className="flex items-center gap-3">
            <Phone className="w-5 h-5 text-blue-600" />
            <a href={`tel:${location.phone}`} className="text-slate-600 hover:text-blue-600 transition-colors">
              {location.phone}
            </a>
          </div>
          <div className="flex items-start gap-3">
            <Clock className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <span className="text-slate-600">{location.hours}</span>
          </div>
        </div>
        
        <Button 
          className="w-full bg-blue-600 hover:bg-blue-700"
          onClick={() => window.open(`https://www.google.com/maps/dir/?api=1&destination=${location.coordinates[0]},${location.coordinates[1]}`, '_blank')}
        >
          <Navigation className="w-4 h-4 mr-2" />
          Get Directions
        </Button>
      </div>
    </motion.div>
  );
}

export default function Locations() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero */}
      <section className="pt-32 pb-16 bg-slate-900">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <span className="text-blue-400 font-semibold text-sm tracking-wider uppercase">Find Us</span>
            <h1 className="text-4xl md:text-5xl font-bold text-white mt-4 mb-6">
              Our Locations
            </h1>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto">
              Visit one of our convenient locations for premium automotive service. 
              Both facilities are equipped with state-of-the-art diagnostic tools.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Locations Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-8">
            {locations.map((location, index) => (
              <LocationCard key={location.name} location={location} index={index} />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}