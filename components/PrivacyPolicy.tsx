import React from 'react';

const PrivacyPolicy: React.FC = () => {
  return (
    <div className="pt-32 pb-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 animate-fade-in-up">
      <div className="mb-12 border-b border-stone-200 pb-8">
        <span className="text-amber-700 font-bold tracking-widest text-xs uppercase mb-2 block">Data Protection</span>
        <h1 className="text-4xl md:text-5xl font-serif text-stone-900 mb-6">Privacy Policy</h1>
        <p className="text-stone-500 font-light">Effective Date: October 24, 2024</p>
      </div>

      <div className="space-y-12 text-stone-600 font-light leading-relaxed">
        <section className="animate-fade-in-up animation-delay-100">
          <h2 className="text-2xl font-serif text-stone-900 mb-4">1. Information We Collect</h2>
          <p className="mb-4">
            At ATVS, we value your privacy and are committed to protecting your personal data. We collect the following types of information:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>Personal Identification:</strong> Name, address, email, phone number, and date of birth.</li>
            <li><strong>Verification Documents:</strong> Driver's license details and government-issued ID copies.</li>
            <li><strong>Financial Information:</strong> Credit card details (processed securely via our payment partners).</li>
            <li><strong>Usage Data:</strong> Information about your vehicle preferences, rental history, and interactions with our digital platforms.</li>
          </ul>
        </section>

        <section className="animate-fade-in-up animation-delay-200">
          <h2 className="text-2xl font-serif text-stone-900 mb-4">2. How We Use Your Information</h2>
          <p>We use your data to:</p>
          <ul className="list-disc pl-5 space-y-2 mt-2">
            <li>Process and confirm your vehicle reservations.</li>
            <li>Verify your identity and eligibility to rent.</li>
            <li>Communicate with you regarding your booking or our services.</li>
          </ul>
        </section>

        <section className="animate-fade-in-up animation-delay-300">
          <h2 className="text-2xl font-serif text-stone-900 mb-4">3. Data Security</h2>
          <p>
            We implement industry-standard security measures to protect your personal information from unauthorized access, alteration, disclosure, or destruction. All payment transactions are encrypted using SSL technology.
          </p>
        </section>

        <section className="animate-fade-in-up animation-delay-400">
          <h2 className="text-2xl font-serif text-stone-900 mb-4">4. Information Sharing</h2>
          <p>
            We do not sell your personal information to third parties. We may share your data with trusted partners solely for the purpose of providing our services (e.g., insurance providers, roadside assistance, payment processors) or when required by law.
          </p>
        </section>

        <section className="animate-fade-in-up animation-delay-500">
          <h2 className="text-2xl font-serif text-stone-900 mb-4">5. Cookies & Tracking</h2>
          <p>
            Our website uses cookies to enhance your browsing experience and analyze site traffic. You can choose to disable cookies through your browser settings, though this may limit some functionality of our site.
          </p>
        </section>
      </div>
    </div>
  );
};

export default PrivacyPolicy;