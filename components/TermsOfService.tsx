import React from 'react';

const TermsOfService: React.FC = () => {
  return (
    <div className="pt-32 pb-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 animate-fade-in-up">
      <div className="mb-12 border-b border-stone-200 pb-8">
        <span className="text-amber-700 font-bold tracking-widest text-xs uppercase mb-2 block">Legal</span>
        <h1 className="text-4xl md:text-5xl font-serif text-stone-900 mb-6">Terms of Service</h1>
        <p className="text-stone-500 font-light">Last Updated: October 24, 2024</p>
      </div>

      <div className="space-y-12 text-stone-600 font-light leading-relaxed">
        <section className="animate-fade-in-up animation-delay-100">
          <h2 className="text-2xl font-serif text-stone-900 mb-4">1. Acceptance of Terms</h2>
          <p>
            Welcome to ATVS (AnyTimeVehicleService). By accessing our website, mobile application, or utilizing our vehicle rental services, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services.
          </p>
        </section>

        <section className="animate-fade-in-up animation-delay-200">
          <h2 className="text-2xl font-serif text-stone-900 mb-4">2. Eligibility & Requirements</h2>
          <p className="mb-4">To rent a vehicle from ATVS, you must:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Be at least 21 years of age.</li>
            <li>Possess a valid driver's license that has been held for at least two years.</li>
            <li>Provide a valid major credit card for security deposit purposes.</li>
            <li>Pass our identity verification process.</li>
          </ul>
        </section>

        <section className="animate-fade-in-up animation-delay-300">
          <h2 className="text-2xl font-serif text-stone-900 mb-4">3. Booking & Cancellations</h2>
          <p className="mb-4">
            <strong>Reservations:</strong> Vehicles are subject to availability. We recommend booking at least 48 hours in advance for specific models.
          </p>
          <p className="mb-4">
            <strong>Cancellations:</strong> You may cancel your reservation up to 24 hours before your scheduled pick-up time for a full refund. Cancellations made within 24 hours of pick-up may be subject to a cancellation fee equivalent to one day's rental.
          </p>
        </section>

        <section className="animate-fade-in-up animation-delay-400">
          <h2 className="text-2xl font-serif text-stone-900 mb-4">4. Vehicle Use & Restrictions</h2>
          <p>
            Vehicles must be operated in a safe and legal manner at all times. Smoking is strictly prohibited in all ATVS vehicles. Off-road driving is permitted only in designated 4x4 vehicles and within legal boundaries. Vehicles may not be used for racing, towing (unless authorized), or transportation of hazardous materials.
          </p>
        </section>

        <section className="animate-fade-in-up animation-delay-500">
          <h2 className="text-2xl font-serif text-stone-900 mb-4">5. Insurance & Liability</h2>
          <p>
            While ATVS provides premium insurance coverage, the Renter is responsible for any deductible amounts in the event of an accident. The Renter is fully liable for damage caused by negligence, violation of these terms, or operation of the vehicle under the influence of alcohol or drugs.
          </p>
        </section>

        <section className="animate-fade-in-up animation-delay-600">
          <h2 className="text-2xl font-serif text-stone-900 mb-4">6. Security Deposit</h2>
          <p>
            A security deposit will be held on your credit card at the time of pick-up. This amount varies by vehicle category. The deposit will be released within 5-7 business days after the vehicle is returned in satisfactory condition.
          </p>
        </section>
      </div>
    </div>
  );
};

export default TermsOfService;