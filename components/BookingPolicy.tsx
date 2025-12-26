import React from 'react';
import { FileText, UserCheck, Shield, Fuel, Clock, AlertCircle } from 'lucide-react';

const BookingPolicy: React.FC = () => {
  return (
    <div className="pt-32 pb-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 animate-fade-in-up">
      <div className="mb-12 border-b border-stone-200 pb-8">
        <span className="text-amber-700 font-bold tracking-widest text-xs uppercase mb-2 block">Guidelines</span>
        <h1 className="text-4xl md:text-5xl font-serif text-stone-900 mb-6">Booking Policy</h1>
        <p className="text-stone-500 font-light text-lg">
          Essential information to ensure a seamless rental experience with AnyTimeVehicleService.
        </p>
      </div>

      <div className="space-y-16">
        {/* Reservation Process */}
        <section className="animate-fade-in-up animation-delay-100">
          <div className="flex items-center mb-6">
            <div className="p-3 bg-stone-900 text-white rounded-none mr-4">
               <FileText className="h-6 w-6" />
            </div>
            <h2 className="text-2xl font-serif text-stone-900">Reservation & Confirmation</h2>
          </div>
          <div className="pl-0 md:pl-16 space-y-4 text-stone-600 font-light leading-relaxed">
            <p>
              To secure your desired vehicle, we recommend booking at least <strong>48 hours in advance</strong>, especially during peak tourist seasons (October–November & March–April).
            </p>
            <p>
              A <strong>20% non-refundable booking fee</strong> is required to confirm your reservation. The remaining balance is due upon vehicle pick-up or delivery. We accept all major credit cards, bank transfers, and digital wallets.
            </p>
          </div>
        </section>

        {/* Driver Requirements */}
        <section className="animate-fade-in-up animation-delay-200">
          <div className="flex items-center mb-6">
            <div className="p-3 bg-stone-900 text-white rounded-none mr-4">
               <UserCheck className="h-6 w-6" />
            </div>
            <h2 className="text-2xl font-serif text-stone-900">Driver Requirements</h2>
          </div>
          <div className="pl-0 md:pl-16 space-y-4 text-stone-600 font-light leading-relaxed">
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>Minimum Age:</strong> Drivers must be at least 21 years old. For luxury SUVs and high-performance vehicles, the minimum age is 25.</li>
              <li><strong>License:</strong> A valid driver's license held for at least 2 years is mandatory.</li>
              <li><strong>Documents:</strong> A valid government-issued ID (Citizenship card or Passport) is required for verification.</li>
            </ul>
          </div>
        </section>

        {/* Security Deposit */}
        <section className="animate-fade-in-up animation-delay-300">
          <div className="flex items-center mb-6">
            <div className="p-3 bg-stone-900 text-white rounded-none mr-4">
               <Shield className="h-6 w-6" />
            </div>
            <h2 className="text-2xl font-serif text-stone-900">Security Deposit</h2>
          </div>
          <div className="pl-0 md:pl-16 space-y-4 text-stone-600 font-light leading-relaxed">
            <p>
              A refundable security deposit is required for all self-drive rentals. This amount is pre-authorized on your credit card and released within 5-7 business days after the vehicle is returned in satisfactory condition.
            </p>
          </div>
        </section>

        {/* Cancellations */}
        <section className="animate-fade-in-up animation-delay-400">
          <div className="flex items-center mb-6">
            <div className="p-3 bg-stone-900 text-white rounded-none mr-4">
               <AlertCircle className="h-6 w-6" />
            </div>
            <h2 className="text-2xl font-serif text-stone-900">Cancellation Policy</h2>
          </div>
          <div className="pl-0 md:pl-16 space-y-4 text-stone-600 font-light leading-relaxed">
            <div className="overflow-hidden border border-stone-200">
              <table className="min-w-full divide-y divide-stone-200">
                <thead className="bg-stone-50">
                  <tr>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-bold text-stone-500 uppercase tracking-wider">Timeframe</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-bold text-stone-500 uppercase tracking-wider">Refund Amount</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-stone-200">
                  <tr>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-stone-900">48+ hours before pickup</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-stone-600">Full Refund (minus processing fees)</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-stone-900">Less than 24 hours</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-stone-600">No Refund</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default BookingPolicy;