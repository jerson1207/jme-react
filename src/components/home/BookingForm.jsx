import React, { useState } from 'react';
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { format } from "date-fns";
import { Calendar as CalendarIcon, Loader2, CheckCircle } from "lucide-react";
import { base44 } from "@/api/base44Client";

const serviceTypes = [
  { value: "oil_change", label: "Oil Change" },
  { value: "brake_service", label: "Brake Service" },
  { value: "tire_service", label: "Tire Service" },
  { value: "engine_diagnostics", label: "Engine Diagnostics" },
  { value: "ac_service", label: "A/C Service" },
  { value: "transmission", label: "Transmission" },
  { value: "general_maintenance", label: "General Maintenance" },
  { value: "other", label: "Other" }
];

const timeSlots = [
  { value: "morning", label: "Morning (8AM - 12PM)" },
  { value: "afternoon", label: "Afternoon (12PM - 5PM)" },
  { value: "evening", label: "Evening (5PM - 8PM)" }
];

export default function BookingForm({ formRef }) {
  const [formData, setFormData] = useState({
    customer_name: '',
    email: '',
    phone: '',
    service_type: '',
    vehicle_make: '',
    vehicle_model: '',
    vehicle_year: '',
    preferred_date: null,
    preferred_time: '',
    notes: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    await base44.entities.Appointment.create({
      ...formData,
      preferred_date: formData.preferred_date ? format(formData.preferred_date, 'yyyy-MM-dd') : null
    });
    
    setIsSubmitting(false);
    setIsSuccess(true);
    
    setTimeout(() => {
      setIsSuccess(false);
      setFormData({
        customer_name: '',
        email: '',
        phone: '',
        service_type: '',
        vehicle_make: '',
        vehicle_model: '',
        vehicle_year: '',
        preferred_date: null,
        preferred_time: '',
        notes: ''
      });
    }, 3000);
  };

  if (isSuccess) {
    return (
      <section ref={formRef} className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-16"
          >
            <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-10 h-10 text-green-600" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-4">Appointment Requested!</h3>
            <p className="text-slate-500">We'll contact you shortly to confirm your appointment.</p>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section ref={formRef} className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left - Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <span className="text-blue-600 font-semibold text-sm tracking-wider uppercase">Book Now</span>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mt-4 mb-6">
              Schedule Your 
              <span className="text-blue-600"> Service</span>
            </h2>
            <p className="text-xl text-slate-500 mb-10 leading-relaxed">
              Fill out the form and we'll get back to you within 2 hours to confirm 
              your appointment. Same-day service available for most repairs.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center flex-shrink-0">
                  <CalendarIcon className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900 mb-1">Operating Hours</h4>
                  <p className="text-slate-500">Mon-Fri: 8AM - 8PM</p>
                  <p className="text-slate-500">Sat-Sun: 9AM - 6PM</p>
                </div>
              </div>
            </div>

            <div className="mt-10 p-6 rounded-2xl bg-slate-900 text-white">
              <h4 className="font-semibold mb-2">Need Immediate Help?</h4>
              <p className="text-slate-400 text-sm mb-4">For emergencies or urgent repairs, call us directly.</p>
              <a href="tel:1-800-AUTO-FIX" className="text-2xl font-bold text-blue-400 hover:text-blue-300 transition-colors">
                1-800-AUTO-FIX
              </a>
            </div>
          </motion.div>

          {/* Right - Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-slate-50 rounded-3xl p-8"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Full Name *</label>
                  <Input
                    required
                    value={formData.customer_name}
                    onChange={(e) => setFormData({...formData, customer_name: e.target.value})}
                    placeholder="John Smith"
                    className="bg-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Phone *</label>
                  <Input
                    required
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    placeholder="(555) 123-4567"
                    className="bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Email</label>
                <Input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  placeholder="john@example.com"
                  className="bg-white"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Service Type *</label>
                <Select
                  value={formData.service_type}
                  onValueChange={(value) => setFormData({...formData, service_type: value})}
                >
                  <SelectTrigger className="bg-white">
                    <SelectValue placeholder="Select a service" />
                  </SelectTrigger>
                  <SelectContent>
                    {serviceTypes.map((type) => (
                      <SelectItem key={type.value} value={type.value}>{type.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="grid sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Vehicle Make</label>
                  <Input
                    value={formData.vehicle_make}
                    onChange={(e) => setFormData({...formData, vehicle_make: e.target.value})}
                    placeholder="Toyota"
                    className="bg-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Model</label>
                  <Input
                    value={formData.vehicle_model}
                    onChange={(e) => setFormData({...formData, vehicle_model: e.target.value})}
                    placeholder="Camry"
                    className="bg-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Year</label>
                  <Input
                    value={formData.vehicle_year}
                    onChange={(e) => setFormData({...formData, vehicle_year: e.target.value})}
                    placeholder="2022"
                    className="bg-white"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Preferred Date *</label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button variant="outline" className="w-full justify-start text-left bg-white">
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {formData.preferred_date ? format(formData.preferred_date, 'PPP') : 'Pick a date'}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={formData.preferred_date}
                        onSelect={(date) => setFormData({...formData, preferred_date: date})}
                        disabled={(date) => date < new Date()}
                      />
                    </PopoverContent>
                  </Popover>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Preferred Time</label>
                  <Select
                    value={formData.preferred_time}
                    onValueChange={(value) => setFormData({...formData, preferred_time: value})}
                  >
                    <SelectTrigger className="bg-white">
                      <SelectValue placeholder="Select time" />
                    </SelectTrigger>
                    <SelectContent>
                      {timeSlots.map((slot) => (
                        <SelectItem key={slot.value} value={slot.value}>{slot.label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Additional Notes</label>
                <Textarea
                  value={formData.notes}
                  onChange={(e) => setFormData({...formData, notes: e.target.value})}
                  placeholder="Describe any specific issues or concerns..."
                  className="bg-white min-h-[100px]"
                />
              </div>

              <Button 
                type="submit" 
                disabled={isSubmitting || !formData.customer_name || !formData.phone || !formData.service_type || !formData.preferred_date}
                className="w-full bg-blue-600 hover:bg-blue-700 py-6 text-lg rounded-xl"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  'Request Appointment'
                )}
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}