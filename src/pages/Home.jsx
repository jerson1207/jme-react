import React, { useRef } from 'react';
import Hero from '@/components/home/Hero';
import ServicesSection from '@/components/home/ServicesSection';
import WhyChooseUs from '@/components/home/WhyChooseUs';
import TestimonialsSection from '@/components/home/TestimonialsSection';
import BookingForm from '@/components/home/BookingForm';
import Footer from '@/components/home/Footer';

export default function Home() {
  const bookingRef = useRef(null);

  const scrollToBooking = () => {
    bookingRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white">
      <Hero onBookClick={scrollToBooking} />
      <ServicesSection />
      <WhyChooseUs />
      <TestimonialsSection />
      <BookingForm formRef={bookingRef} />
      <Footer />
    </div>
  );
}