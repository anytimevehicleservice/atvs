import React, { useState, useEffect } from 'react';
import { X, Calendar, MessageSquare, Loader2, ChevronDown, CheckCircle, ArrowRight, ShieldCheck, Info, AlertCircle, MapPin } from 'lucide-react';
import { Vehicle } from '../types';
import { supabase } from '../lib/supabaseClient';
import Toast from './Toast';

interface BookingModalProps {
  vehicle: Vehicle;
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzJzDNZp8vrwUHo1iMhf7vMa40ssTkUYYPtacvJZ-EfPj2h9KbhfAz5ewvl4KsZHx0n/exec";

const BookingModal: React.FC<BookingModalProps> = ({ vehicle, isOpen, onClose, onSuccess }) => {
  const [step, setStep] = useState<'details' | 'confirm' | 'result'>('details');
  const [formData, setFormData] = useState({
    fromDate: '',
    toDate: '',
    message: '',
    subCategory: ''
  });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [toast, setToast] = useState<{ show: boolean; message: string; type: 'success' | 'error' }>({
    show: false,
    message: '',
    type: 'success'
  });

  useEffect(() => {
    if (isOpen && vehicle) {
      setFormData(prev => ({
        ...prev,
        subCategory: vehicle.subCategories?.[0] || 'Standard'
      }));
      setStep('details');
      setStatus('idle');
    }
  }, [isOpen, vehicle]);

  if (!isOpen) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    
    setFormData(prev => {
      const newData = { ...prev, [name]: value };
      
      // Validation logic: If fromDate is changed and toDate is now before it, reset toDate
      if (name === 'fromDate') {
        if (prev.toDate && value > prev.toDate) {
          newData.toDate = value; // Default return to departure if invalid
        }
      }
      
      return newData;
    });
  };

  const handleNextToConfirmation = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('confirm');
  };

  const handleFinalSuccess = () => {
    onSuccess();
    onClose();
  };

  const handleSubmit = async () => {
    setLoading(true);

    try {
      const { data: { user } } = await supabase.auth.getUser();

      if (!user) {
        setToast({ show: true, message: "Authentication required. Please log in again.", type: 'error' });
        setLoading(false);
        return;
      }

      const vehicleDescription = `${vehicle.model} - ${formData.subCategory}`;
      const bookingData = {
        vehicleid: vehicle.id,
        vehiclemodel: vehicleDescription,
        subcategory: formData.subCategory,
        fromdate: formData.fromDate,
        todate: formData.toDate,
        message: formData.message,
        phonenumber: user.user_metadata?.phone,
        fullname: `${user.user_metadata?.first_name || ''} ${user.user_metadata?.last_name || ''}`.trim(),
      };

      // Submit to Google Sheets (Silent fail for non-critical external logging)
      fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bookingData),
      }).catch(err => console.warn("Google Sheets logging failed", err));

      // Update Supabase User Metadata
      const newBooking = {
        vehicle_id: vehicle.id,
        vehicle_model: vehicleDescription,
        sub_category: formData.subCategory,
        from_date: formData.fromDate,
        to_date: formData.toDate,
        message: formData.message,
        created_at: new Date().toISOString()
      };

      const existingBookings = user.user_metadata?.booking || [];
      
      const { error } = await supabase.auth.updateUser({
        data: {
          booking: [...existingBookings, newBooking]
        }
      });

      if (error) throw error;

      setStatus('success');
      setStep('result');
      setLoading(false);

    } catch (error: any) {
      console.error("Booking failed:", error);
      setStatus('error');
      setStep('result');
      setLoading(false);
    }
  };

  const formatDateString = (dateStr: string) => {
    if (!dateStr) return 'Not selected';
    return new Date(dateStr).toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    });
  };

  // Get today's date in YYYY-MM-DD format for the 'min' attribute
  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-stone-900/90 backdrop-blur-md transition-all duration-300">
      {toast.show && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast({ ...toast, show: false })}
        />
      )}
      
      <div className="bg-white w-full max-w-2xl shadow-2xl overflow-hidden animate-scale-in flex flex-col max-h-[90vh]">
        {/* Header - Fixed */}
        <div className="flex justify-between items-center p-6 border-b border-stone-100 bg-stone-50">
          <div>
             <span className="text-amber-700 font-black tracking-[0.2em] text-[10px] uppercase block mb-1">
               {step === 'details' ? 'Reservation Request' : step === 'confirm' ? 'Confirm Details' : 'Booking Result'}
             </span>
             <h3 className="text-3xl font-serif text-stone-900">{vehicle.model}</h3>
          </div>
          <button onClick={onClose} className="text-stone-400 hover:text-stone-900 transition-colors p-2 hover:bg-stone-100 rounded-full">
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Content - Scrollable */}
        <div className="flex-1 overflow-y-auto">
          {step === 'details' && (
            <form onSubmit={handleNextToConfirmation} className="p-8 space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                 <div>
                    <label className="block text-[10px] font-black uppercase tracking-widest text-stone-400 mb-3">Service Category</label>
                    <div className="relative">
                        <select
                          name="subCategory"
                          value={formData.subCategory}
                          onChange={handleChange}
                          className="w-full bg-stone-50 border-b-2 border-stone-200 py-3 pl-4 pr-10 text-stone-900 focus:outline-none focus:border-amber-700 transition-colors text-sm appearance-none font-bold"
                        >
                            {vehicle.subCategories?.map((cat) => (
                                <option key={cat} value={cat}>{cat}</option>
                            ))}
                        </select>
                        <ChevronDown className="absolute right-3 top-3.5 h-4 w-4 text-stone-400 pointer-events-none" />
                    </div>
                 </div>

                 <div className="space-y-6">
                    <div className="relative">
                       <label className="block text-[10px] font-black uppercase tracking-widest text-stone-400 mb-3">Departure Date</label>
                       <div className="relative group">
                          <Calendar className="absolute left-0 top-3 h-4 w-4 text-stone-300 group-focus-within:text-amber-700 transition-colors" />
                          <input 
                             type="date" 
                             name="fromDate"
                             value={formData.fromDate}
                             onChange={handleChange}
                             min={today}
                             required
                             className="w-full bg-transparent border-b-2 border-stone-200 py-2 pl-7 text-stone-900 focus:outline-none focus:border-amber-700 transition-colors text-sm font-bold"
                          />
                       </div>
                    </div>
                    <div className="relative">
                       <label className="block text-[10px] font-black uppercase tracking-widest text-stone-400 mb-3">Return Date</label>
                       <div className="relative group">
                          <Calendar className="absolute left-0 top-3 h-4 w-4 text-stone-300 group-focus-within:text-amber-700 transition-colors" />
                          <input 
                             type="date" 
                             name="toDate"
                             value={formData.toDate}
                             onChange={handleChange}
                             min={formData.fromDate || today}
                             required
                             className="w-full bg-transparent border-b-2 border-stone-200 py-2 pl-7 text-stone-900 focus:outline-none focus:border-amber-700 transition-colors text-sm font-bold"
                          />
                       </div>
                    </div>
                 </div>
              </div>

              <div>
                <label className="block text-[10px] font-black uppercase tracking-widest text-stone-400 mb-3">Notes & Special Requirements</label>
                <div className="relative group">
                    <MessageSquare className="absolute left-0 top-3 h-4 w-4 text-stone-300 group-focus-within:text-amber-700 transition-colors" />
                    <textarea 
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={3}
                      className="w-full bg-transparent border-b-2 border-stone-200 py-2 pl-7 text-stone-900 focus:outline-none focus:border-amber-700 transition-colors text-sm resize-none font-light leading-relaxed"
                      placeholder="Share pick-up location or specific needs..."
                    ></textarea>
                </div>
              </div>

              <div className="bg-amber-50/50 p-6 border border-amber-100 flex items-start space-x-4">
                 <ShieldCheck className="h-5 w-5 text-amber-700 flex-shrink-0" />
                 <p className="text-xs text-stone-700 font-medium leading-relaxed">
                   Confirmation required: Our concierge will review this request and contact you via phone to finalize logistics and billing.
                 </p>
              </div>

              <div className="pt-4">
                <button 
                  type="submit"
                  className="w-full bg-stone-900 text-white px-8 py-5 font-black uppercase tracking-[0.2em] text-[11px] hover:bg-amber-700 transition-colors flex items-center justify-center shadow-lg group"
                >
                  Continue to Verification
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </form>
          )}

          {step === 'confirm' && (
            <div className="p-8 space-y-8 animate-fade-in">
               <div className="space-y-6">
                 <h4 className="text-xs font-black uppercase tracking-widest text-amber-700 border-b-2 border-amber-100 pb-3">Booking Summary</h4>
                 
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-y-8 gap-x-12 bg-stone-50 p-6 rounded-none">
                    <div className="space-y-1">
                       <p className="text-[10px] font-bold text-stone-400 uppercase tracking-widest">Selected Vehicle</p>
                       <p className="text-base font-black text-stone-900">{vehicle.model}</p>
                    </div>
                    <div className="space-y-1">
                       <p className="text-[10px] font-bold text-stone-400 uppercase tracking-widest">Fleet Class</p>
                       <p className="text-base font-black text-stone-900">{formData.subCategory}</p>
                    </div>
                    <div className="space-y-1">
                       <p className="text-[10px] font-bold text-stone-400 uppercase tracking-widest">From</p>
                       <div className="flex items-center text-stone-900">
                          <Calendar className="h-3.5 w-3.5 mr-2 text-amber-700" />
                          <p className="text-sm font-bold">{formatDateString(formData.fromDate)}</p>
                       </div>
                    </div>
                    <div className="space-y-1">
                       <p className="text-[10px] font-bold text-stone-400 uppercase tracking-widest">To</p>
                       <div className="flex items-center text-stone-900">
                          <Calendar className="h-3.5 w-3.5 mr-2 text-amber-700" />
                          <p className="text-sm font-bold">{formatDateString(formData.toDate)}</p>
                       </div>
                    </div>
                 </div>

                 {formData.message && (
                   <div className="pt-2 px-6">
                      <p className="text-[10px] font-bold text-stone-400 uppercase tracking-widest mb-2">Instructions</p>
                      <div className="bg-white border-l-2 border-amber-500 p-4">
                        <p className="text-sm text-stone-700 font-light italic leading-relaxed">"{formData.message}"</p>
                      </div>
                   </div>
                 )}
               </div>

               <div className="bg-stone-900 text-white p-6 flex items-start space-x-5">
                  <div className="bg-white/10 p-2 rounded-full">
                    <Info className="h-5 w-5 text-amber-500 flex-shrink-0" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest mb-1 text-amber-400">Final Confirmation</p>
                    <p className="text-[11px] text-stone-300 leading-relaxed font-light">
                      Submitting this form initiates a priority reservation. An ATVS agent will call you to verify details and confirm the final rate.
                    </p>
                  </div>
               </div>

               <div className="flex flex-col sm:flex-row gap-4 pt-4">
                 <button 
                   type="button"
                   onClick={() => setStep('details')}
                   className="flex-1 px-8 py-5 border-2 border-stone-200 text-stone-500 font-black uppercase tracking-[0.2em] text-[10px] hover:bg-stone-100 transition-colors"
                 >
                   Edit Details
                 </button>
                 <button 
                   type="button"
                   onClick={handleSubmit}
                   disabled={loading}
                   className="flex-[2] bg-amber-700 text-white px-8 py-5 font-black uppercase tracking-[0.2em] text-[11px] hover:bg-amber-800 transition-all shadow-xl disabled:opacity-50 flex items-center justify-center transform active:scale-[0.98]"
                 >
                   {loading ? (
                    <div className="flex items-center">
                      <Loader2 className="h-4 w-4 animate-spin mr-3" /> 
                      <span>Processing...</span>
                    </div>
                   ) : 'Confirm Reservation Request'}
                 </button>
               </div>
            </div>
          )}

          {step === 'result' && (
            <div className="p-16 text-center space-y-10 animate-fade-in">
              {status === 'success' ? (
                <>
                  <div className="relative inline-block">
                    <div className="absolute inset-0 bg-green-100 rounded-full scale-150 animate-pulse"></div>
                    <div className="relative w-28 h-28 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6 border-4 border-white shadow-xl">
                      <CheckCircle className="h-16 w-16 text-green-600" />
                    </div>
                  </div>
                  <div>
                    <h4 className="text-4xl font-serif text-stone-900 mb-6">Request Received</h4>
                    <p className="text-stone-500 font-light leading-relaxed max-w-sm mx-auto text-lg">
                      Your interest in the <span className="font-bold text-stone-900">{vehicle.model}</span> has been logged. Our specialist team is checking availability now.
                    </p>
                  </div>
                  <div className="pt-6">
                    <button 
                      type="button"
                      onClick={onClose}
                      className="bg-stone-900 text-white px-12 py-5 font-black uppercase tracking-widest text-[11px] hover:bg-amber-700 transition-all shadow-xl"
                    >
                      Return Home
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <div className="w-28 h-28 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-6 border-4 border-white shadow-xl">
                    <AlertCircle className="h-16 w-16 text-red-600" />
                  </div>
                  <div>
                    <h4 className="text-4xl font-serif text-stone-900 mb-6">Service Interruption</h4>
                    <p className="text-stone-500 font-light leading-relaxed max-w-sm mx-auto text-lg">
                      We were unable to transmit your booking request. This could be due to a temporary network issue.
                    </p>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
                    <button 
                        type="button"
                        onClick={() => setStep('confirm')}
                        className="px-10 py-5 border-2 border-stone-200 text-stone-900 font-black uppercase tracking-widest text-[10px] hover:bg-stone-50 transition-all"
                    >
                        Try Once More
                    </button>
                    <button 
                        type="button"
                        onClick={onClose}
                        className="bg-stone-900 text-white px-10 py-5 font-black uppercase tracking-widest text-[10px] hover:bg-amber-700 transition-all"
                    >
                        Return Home
                    </button>
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookingModal;