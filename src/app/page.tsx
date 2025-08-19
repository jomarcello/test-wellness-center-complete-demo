'use client';

import { getCurrentPractice } from '@/lib/practice-config';
import ChatDemo from '@/components/ChatDemo';
import VoiceDemo from '@/components/VoiceDemo';
import { Calendar, Phone, MapPin, Clock, Star, CheckCircle } from 'lucide-react';

export default function HealthcarePage() {
  const practice = getCurrentPractice();
  
  return (
    <div className={practice.template.backgroundGradient}>
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-white/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-gray-900">{practice.name}</h1>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl font-bold text-gray-900 mb-6">
              {practice.template.heroTitle}
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              {practice.template.heroSubtitle}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className={practice.template.buttonStyling}>
                <Calendar className="w-5 h-5 mr-2" />
                {practice.template.ctaText}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                {practice.template.aboutTitle}
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                {practice.template.aboutText}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-16 bg-white/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              {practice.template.servicesTitle}
            </h2>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {practice.services.map((service, index) => (
              <div key={index} className={practice.template.cardStyling}>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{service.name}</h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                {service.duration && (
                  <div className="flex items-center text-sm text-gray-500">
                    <Clock className="w-4 h-4 mr-1" />
                    {service.duration}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Assistant Demos */}
      <section id="demos" className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              AI Assistant Demo
            </h2>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-8">
            <ChatDemo />
            <VoiceDemo />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-4">{practice.name}</h3>
            <p className="text-gray-400 mb-4">{practice.branding.tagline}</p>
            <div className="flex justify-center items-center space-x-4 text-sm text-gray-400">
              <span>© 2025 {practice.name}</span>
              <span>•</span>
              <span>{practice.doctor}</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}