import React, { useState, useEffect } from 'react';
import { X, Calendar, MessageSquare, Loader2, ChevronDown } from 'lucide-react';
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
  const [formData, setFormData] = useState({
    fromDate: '',
    toDate: '',
    message: '',
    subCategory: ''
  });
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<{ show: boolean; message: string; type: 'success' | 'error' }>({
    show: false,
    message: '',
    type: 'success'
  });

  // Reset form and set default subCategory when modal opens or vehicle changes
  useEffect(() => {
    if (isOpen && vehicle) {
      setFormData(prev => ({
        ...prev,
        subCategory: vehicle.subCategories?.[0] || 'Standard'
      }));
    }
  }, [isOpen, vehicle]);

  if (!isOpen) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // 1. Authenticate User
      const { data: { user } } = await supabase.auth.getUser();

      if (!user) {
        setToast({ show: true, message: "Please log in to book a vehicle.", type: 'error' });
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

      // 2. Submit to Google Sheets
      await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(bookingData),
      });

      // 3. Update Supabase User Metadata
      const newBooking = {
        vehicle_id: vehicle.id,
        vehicle_model: vehicleDescription,
        sub_category: formData.subCategory,
        from_date: formData.fromDate,
        to_date: formData.toDate,
        message: formData.message,
        created_at: new Date().toISOString()
      };

      const existingBookings = user.user_metadata.booking || [];
      
      const { error } = await supabase.auth.updateUser({
        data: {
          booking: [...existingBookings, newBooking]
        }
      });

      if (error) throw error;

      setTimeout(() => {
        setLoading(false);
        setFormData({
            fromDate: '',
            toDate: '',
            message: '',
            subCategory: ''
        });
        onClose();
        onSuccess();
      }, 1000);

    } catch (error: any) {
      console.error("Booking failed:", error);
      setToast({ 
        show: true, 
        message: "Failed to complete booking. Please check your connection and try again.", 
        type: 'error' 
      });
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-stone-900/80 backdrop-blur-sm">
      {toast.show && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast({ ...toast, show: false })}
        />
      )}
      <div className="bg-white w-full max-w-lg shadow-2xl overflow-hidden animate-[fadeIn_0.3s_ease-out]">
        <div className="flex justify-between items-center p-6 border-b border-stone-100">
          <div>
             <span className="text-amber-700 font-bold tracking-widest text-xs uppercase block mb-1">Reserve Vehicle</span>
             <h3 className="text-2xl font-serif text-stone-900">{vehicle.model}</h3>
          </div>
          <button onClick={onClose} className="text-stone-400 hover:text-stone-900 transition-colors">
            <X className="h-6 w-6" />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          
          {/* Sub-Category Selection */}
          <div>
             <label className="block text-xs font-bold uppercase tracking-widest text-stone-500 mb-2">Select Type</label>
             <div className="relative">
                 <select
                    name="subCategory"
                    value={formData.subCategory}
                    onChange={handleChange}
                    className="w-full bg-stone-50 border-b border-stone-300 py-3 pl-4 pr-10 text-stone-900 focus:outline-none focus:border-stone-900 transition-colors text-sm appearance-none"
                 >
                     {vehicle.subCategories?.map((cat) => (
                         <option key={cat} value={cat}>{cat}</option>
                     ))}
                 </select>
                 <ChevronDown className="absolute right-3 top-3.5 h-4 w-4 text-stone-400 pointer-events-none" />
             </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
             <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-stone-500 mb-2">Pick-up Date</label>
                <div className="relative">
                   <Calendar className="absolute left-0 top-3 h-4 w-4 text-stone-400" />
                   <input 
                      type="date" 
                      name="fromDate"
                      value={formData.fromDate}
                      onChange={handleChange}
                      required
                      className="w-full bg-transparent border-b border-stone-300 py-2 pl-6 text-stone-900 focus:outline-none focus:border-stone-900 transition-colors text-sm"
                   />
                </div>
             </div>
             <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-stone-500 mb-2">Return Date</label>
                <div className="relative">
                   <Calendar className="absolute left-0 top-3 h-4 w-4 text-stone-400" />
                   <input 
                      type="date" 
                      name="toDate"
                      value={formData.toDate}
                      onChange={handleChange}
                      required
                      className="w-full bg-transparent border-b border-stone-300 py-2 pl-6 text-stone-900 focus:outline-none focus:border-stone-900 transition-colors text-sm"
                   />
                </div>
             </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-widest text-stone-500 mb-2">Special Requests</label>
            <div className="relative">
                <MessageSquare className="absolute left-0 top-3 h-4 w-4 text-stone-400" />
                <textarea 
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={3}
                  className="w-full bg-transparent border-b border-stone-300 py-2 pl-6 text-stone-900 focus:outline-none focus:border-stone-900 transition-colors text-sm resize-none"
                  placeholder="Additional requirements..."
                ></textarea>
            </div>
          </div>

          <div className="pt-4">
            <button 
              type="submit"
              disabled={loading}
              className="w-full bg-stone-900 text-white px-8 py-4 font-bold uppercase tracking-widest text-xs hover:bg-amber-700 transition-colors disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center"
            >
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Confirm Booking'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BookingModal;