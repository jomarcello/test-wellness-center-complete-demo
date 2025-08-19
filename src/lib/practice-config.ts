// AI-generated practice configuration for Test Wellness Center
// Clean template for healthcare lead generation automation

export interface PracticeConfig {
  id: string;
  name: string;
  doctor: string;
  location: string;
  agentId: string;
  type: 'chiropractic' | 'wellness' | 'beauty' | 'fysio';
  
  chat: {
    assistantName: string;
    initialMessage: string;
    systemPrompt: string;
  };
  
  voice: {
    firstMessage: string;
  };
  
  services: Array<{
    name: string;
    description: string;
    duration?: string;
  }>;
  
  branding: {
    primaryColor: string;
    tagline: string;
    focus: string;
  };
  
  template: {
    pageTitle: string;
    heroTitle: string;
    heroSubtitle: string;
    ctaText: string;
    aboutTitle: string;
    aboutText: string;
    servicesTitle: string;
    contactTitle: string;
    backgroundGradient: string;
    cardStyling: string;
    buttonStyling: string;
  };
}

// Personalized practice configuration
export const practiceConfig: PracticeConfig = {
  id: 'test-wellness-center',
  name: 'Test Wellness Center',
  doctor: 'Dr. Sarah Johnson',
  location: 'Amsterdam, Netherlands',
  agentId: 'agent_test_wellness_center',
  type: 'wellness',
  
  chat: {
    assistantName: 'Assistant',
    initialMessage: 'Welcome to Test Wellness Center! How can I help you schedule an appointment today?',
    systemPrompt: 'You are a professional healthcare scheduling assistant.'
  },
  
  voice: {
    firstMessage: 'Thank you for calling Test Wellness Center. How may I assist you with scheduling today?'
  },
  
  services: [
    { name: 'Consultation', description: 'Professional healthcare consultation', duration: '30-45 minutes' },
    { name: 'Treatment', description: 'Specialized treatment services', duration: '45-60 minutes' },
    { name: 'Follow-up', description: 'Follow-up appointment and care', duration: '15-30 minutes' }
  ],
  
  branding: {
    primaryColor: '#2563eb',
    tagline: 'Professional Healthcare Excellence',
    focus: 'Expert healthcare services'
  },
  
  template: {
    pageTitle: 'Test Wellness Center - Professional Healthcare',
    heroTitle: 'Expert Healthcare Services',
    heroSubtitle: 'Professional medical care with Dr. Sarah Johnson',
    ctaText: 'Schedule Consultation',
    aboutTitle: 'About Test Wellness Center',
    aboutText: 'At Test Wellness Center, we provide professional healthcare services focused on patient care and treatment excellence.',
    servicesTitle: 'Our Services',
    contactTitle: 'Schedule Your Appointment',
    backgroundGradient: 'bg-gradient-to-br from-blue-50 via-indigo-50 to-blue-100',
    cardStyling: 'bg-white rounded-xl shadow-lg p-6 border border-blue-100',
    buttonStyling: 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold px-8 py-4 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300'
  }
};

// Helper function for components
export function getCurrentPractice(): PracticeConfig {
  return practiceConfig;
}