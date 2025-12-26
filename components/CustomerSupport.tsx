import React, { useState } from 'react';
import { Phone, Mail, MapPin, ArrowRight } from 'lucide-react';
import Toast from './Toast';

const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxlX-SflH-pUf-D9DcEuZ4M5LW4SqBojqOtqrO-sruqoqEAcJt7Af2YgudMIbV5os0/exec";

const CustomerSupport: React.FC = () => {
  const [form, setForm] = useState({
    fullname: "",
    emailaddress: "",
    phonenumber: "",
    subject: "General Inquiry",
    message: ""
  });

  const [toast, setToast] = useState<{ show: boolean; message: string; type: 'success' | 'error' }>({
    show: false,
    message: '',
    type: 'success'
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      setToast({
        show: true,
        message: 'Your message has been sent successfully. We will get back to you shortly.',
        type: 'success'
      });

      setForm({
        fullname: "",
        emailaddress: "",
        phonenumber: "",
        subject: "General Inquiry",
        message: ""
      });
    } catch (error) {
      console.error("Error submitting form", error);
      setToast({
        show: true,
        message: 'Something went wrong. Please try again later.',
        type: 'error'
      });
    }
  };

  return (
    <section className="py-24 bg-stone-50 relative">
      {toast.show && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast({ ...toast, show: false })}
        />
      )}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24">
          
          {/* Contact Info */}
          <div className="lg:col-span-5">
            <span className="text-amber-700 font-bold tracking-widest text-xs uppercase mb-4 block">Get in Touch</span>
            <h2 className="text-4xl md:text-5xl font-serif text-stone-900 mb-8">
              Concierge Service
            </h2>
            <p className="text-lg text-stone-500 font-light mb-12">
              Our dedicated support team is available 24/7 to ensure your journey is smooth and hassle-free. Reach out for bespoke arrangements.
            </p>

            <div className="space-y-6">
              {/* Phone Highlight */}
              <div className="flex items-start p-6 bg-white border-l-4 border-amber-600 shadow-sm hover:shadow-md transition-shadow group">
                <div className="flex-shrink-0 mt-1">
                  <Phone className="h-6 w-6 text-amber-700 group-hover:scale-110 transition-transform" />
                </div>
                <div className="ml-6">
                  <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-stone-400 mb-2">Direct Line</h3>
                  <p className="text-xl font-serif text-stone-900 hover:text-amber-700 cursor-pointer transition-colors">+977 985-1026024</p>
                  <p className="text-xl font-serif text-stone-900 hover:text-amber-700 cursor-pointer transition-colors">+977 984-1157765</p>
                  <p className="text-xl font-serif text-stone-900 hover:text-amber-700 cursor-pointer transition-colors">+977 970-9999099</p>
                </div>
              </div>

              {/* Email Highlight */}
              <div className="flex items-start p-6 bg-white border-l-4 border-stone-900 shadow-sm hover:shadow-md transition-shadow group">
                <div className="flex-shrink-0 mt-1">
                  <Mail className="h-6 w-6 text-amber-700 group-hover:scale-110 transition-transform" />
                </div>
                <div className="ml-6">
                  <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-stone-400 mb-2">Email Inquiries</h3>
                  <p className="text-xl font-serif text-stone-900 hover:text-amber-700 cursor-pointer transition-colors break-all">anytimevehicleservice@gmail.com</p>
                </div>
              </div>

              {/* Office Highlight */}
              <div className="flex items-start p-6 bg-white border-l-4 border-stone-300 shadow-sm hover:shadow-md transition-shadow group">
                <div className="flex-shrink-0 mt-1">
                  <MapPin className="h-6 w-6 text-amber-700 group-hover:scale-110 transition-transform" />
                </div>
                <div className="ml-6">
                  <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-stone-400 mb-2">Corporate Office</h3>
                  <p className="text-lg font-serif text-stone-900">Ranibari Samakhushi,</p>
                  <p className="text-lg font-serif text-stone-900">Kathmandu, Nepal</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7 bg-white p-8 md:p-12 shadow-2xl shadow-stone-200/50">
            <h3 className="text-2xl font-serif text-stone-900 mb-8">Send an Inquiry</h3>
            <form className="space-y-8" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="relative">
                  <input 
                    type="text" 
                    id="name"
                    name="fullname"
                    value={form.fullname}
                    onChange={handleChange}
                    className="peer w-full border-b border-stone-300 py-3 bg-transparent text-stone-900 focus:outline-none focus:border-stone-900 transition-colors placeholder-transparent"
                    placeholder="Full Name"
                    required
                  />
                  <label htmlFor="name" className="absolute left-0 -top-3.5 text-stone-500 text-xs transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-stone-400 peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-stone-900 peer-focus:text-xs">
                    Full Name
                  </label>
                </div>
                <div className="relative">
                  <input 
                    type="email" 
                    id="email"
                    name="emailaddress"
                    value={form.emailaddress}
                    onChange={handleChange}
                    className="peer w-full border-b border-stone-300 py-3 bg-transparent text-stone-900 focus:outline-none focus:border-stone-900 transition-colors placeholder-transparent"
                    placeholder="Email Address"
                    required
                  />
                  <label htmlFor="email" className="absolute left-0 -top-3.5 text-stone-500 text-xs transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-stone-400 peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-stone-900 peer-focus:text-xs">
                    Email Address
                  </label>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="relative">
                  <input 
                    type="tel" 
                    id="phone"
                    name="phonenumber"
                    value={form.phonenumber}
                    onChange={handleChange}
                    className="peer w-full border-b border-stone-300 py-3 bg-transparent text-stone-900 focus:outline-none focus:border-stone-900 transition-colors placeholder-transparent"
                    placeholder="Phone Number"
                  />
                  <label htmlFor="phone" className="absolute left-0 -top-3.5 text-stone-500 text-xs transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-stone-400 peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-stone-900 peer-focus:text-xs">
                    Phone Number
                  </label>
                </div>
                <div className="relative">
                  <select 
                    id="subject"
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    className="w-full border-b border-stone-300 py-3 bg-transparent text-stone-900 focus:outline-none focus:border-stone-900 transition-colors appearance-none"
                  >
                    <option value="General Inquiry">General Inquiry</option>
                    <option value="Reservation Assistance">Reservation Assistance</option>
                    <option value="Corporate Services">Corporate Services</option>
                  </select>
                  <label htmlFor="subject" className="absolute left-0 -top-3.5 text-stone-500 text-xs">
                    Subject
                  </label>
                </div>
              </div>

              <div className="relative">
                <textarea 
                  id="message"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows={4}
                  className="peer w-full border-b border-stone-300 py-3 bg-transparent text-stone-900 focus:outline-none focus:border-stone-900 transition-colors placeholder-transparent resize-none"
                  placeholder="Message"
                  required
                ></textarea>
                 <label htmlFor="message" className="absolute left-0 -top-3.5 text-stone-500 text-xs transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-stone-400 peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-stone-900 peer-focus:text-xs">
                    Message
                  </label>
              </div>

              <button 
                type="submit" 
                className="inline-flex items-center px-8 py-4 bg-stone-900 text-white font-bold uppercase tracking-widest text-xs hover:bg-amber-700 transition-colors group"
              >
                Send Message
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CustomerSupport;