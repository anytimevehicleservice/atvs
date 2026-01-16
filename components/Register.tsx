import React, { useState } from 'react';
import { ArrowLeft, Loader2, AlertCircle } from 'lucide-react';
import { supabase } from '../lib/supabaseClient';
import Toast from './Toast';

interface RegisterProps {
  onNavigate: (page: string) => void;
}

const Register: React.FC<RegisterProps> = ({ onNavigate }) => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showSuccessToast, setShowSuccessToast] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const { data, error: signUpError } = await supabase.auth.signUp({
        email: formData.email,
        password: formData.password,
        options: {
          data: {
            first_name: formData.firstName,
            last_name: formData.lastName,
            phone: formData.phone,
          },
        },
      });

      if (signUpError) throw signUpError;

      if (data.user) {
        const { error: profileError } = await supabase
          .from('profiles')
          .insert([
            {
              id: data.user.id,
              first_name: formData.firstName,
              last_name: formData.lastName,
              email: formData.email,
              phone: formData.phone
            }
          ]);
          
        if (profileError) {
          console.warn('Profile creation failed (table might not exist or schema mismatch):', profileError.message);
        }

        // Show success toast
        setShowSuccessToast(true);
        
        // Brief delay so user can see the success message before transition
        setTimeout(() => {
          onNavigate('listing');
        }, 1500);
      }
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[100svh] flex bg-stone-50">
      {showSuccessToast && (
        <Toast 
          message="Registration Successful" 
          type="success" 
          onClose={() => setShowSuccessToast(false)} 
        />
      )}
      
      {/* Left Side - Image (Hidden on Mobile) */}
      <div className="hidden lg:block lg:w-1/2 relative overflow-hidden order-last">
        <img 
          src="https://res.cloudinary.com/dolg49ujj/image/upload/v1766657684/bus_bssobv.jpg" 
          alt="AnyTimeVehicleService Excellence" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-stone-900/50 mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-stone-900/90 via-stone-900/20 to-transparent"></div>
        
        <div className="absolute bottom-0 left-0 p-16 text-white">
          <div className="flex items-center mb-6">
             <img 
               src="https://res.cloudinary.com/dolg49ujj/image/upload/v1768555341/atvs_log_stp7ih.webp" 
               alt="ATVS Logo" 
               className="h-32 w-auto object-contain invert brightness-200"
             />
          </div>
          <h2 className="text-4xl font-serif mb-4">Join the Elite.</h2>
          <p className="text-stone-300 font-light text-lg max-w-md leading-relaxed">
            Create an account to unlock premium benefits, priority booking, and access to our signature concierge service across the Himalayas.
          </p>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12 lg:p-24 relative overflow-y-auto">
        <button 
          onClick={() => onNavigate('home')}
          className="absolute top-6 left-6 lg:top-12 lg:left-12 flex items-center text-stone-900 hover:text-amber-700 transition-colors uppercase tracking-widest text-[10px] font-bold bg-white/80 backdrop-blur-sm px-4 py-2 border border-stone-200 shadow-sm z-20"
        >
          <ArrowLeft className="h-3 w-3 mr-2" />
          Back
        </button>

        <div className="w-full max-w-md mt-16 lg:mt-0">
          {/* Mobile Logo Branding */}
          <div className="lg:hidden mb-8 flex justify-start">
             <img 
               src="https://res.cloudinary.com/dolg49ujj/image/upload/v1768555341/atvs_log_stp7ih.webp" 
               alt="ATVS Logo" 
               className="h-16 w-auto object-contain"
             />
          </div>

          <div className="mb-8 sm:mb-10">
            <h1 className="text-3xl sm:text-4xl font-serif text-stone-900 mb-2">Create Account</h1>
            <p className="text-stone-500 font-light text-sm">Begin your premium travel journey with ATVS.</p>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 flex items-start">
              <AlertCircle className="h-5 w-5 text-red-500 mr-2 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-red-700">{error}</p>
            </div>
          )}

          <form onSubmit={handleRegister}>
            <div className="space-y-5 sm:space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
                <div>
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-stone-500 mb-1.5">First Name</label>
                    <input 
                    type="text" 
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                    className="w-full bg-white border-b border-stone-300 py-2.5 text-stone-900 focus:outline-none focus:border-stone-900 transition-colors placeholder-stone-300 text-sm" 
                    placeholder="John"
                    />
                </div>
                <div>
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-stone-500 mb-1.5">Last Name</label>
                    <input 
                    type="text" 
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    required
                    className="w-full bg-white border-b border-stone-300 py-2.5 text-stone-900 focus:outline-none focus:border-stone-900 transition-colors placeholder-stone-300 text-sm" 
                    placeholder="Doe"
                    />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-stone-500 mb-1.5">Email Address</label>
                <input 
                  type="email" 
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full bg-white border-b border-stone-300 py-2.5 text-stone-900 focus:outline-none focus:border-stone-900 transition-colors placeholder-stone-300 text-sm" 
                  placeholder="name@example.com"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-stone-500 mb-1.5">Phone Number</label>
                <input 
                  type="tel" 
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full bg-white border-b border-stone-300 py-2.5 text-stone-900 focus:outline-none focus:border-stone-900 transition-colors placeholder-stone-300 text-sm" 
                  placeholder="980-0000000"
                />
              </div>
              
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-stone-500 mb-1.5">Password</label>
                <input 
                  type="password" 
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  minLength={6}
                  className="w-full bg-white border-b border-stone-300 py-2.5 text-stone-900 focus:outline-none focus:border-stone-900 transition-colors placeholder-stone-300 text-sm" 
                  placeholder="Min 6 characters"
                />
              </div>

              <div className="pt-2">
                <label className="flex items-start space-x-3 cursor-pointer group">
                    <input type="checkbox" required defaultChecked className="mt-1 h-3.5 w-3.5 text-stone-900 border-stone-300 rounded focus:ring-stone-900" />
                    <span className="text-[10px] leading-relaxed text-stone-500 group-hover:text-stone-900 transition-colors">I agree to the <button type="button" className="underline font-bold" onClick={(e) => { e.preventDefault(); onNavigate('terms'); }}>Terms of Service</button> and <button type="button" className="underline font-bold" onClick={(e) => { e.preventDefault(); onNavigate('privacy'); }}>Privacy Policy</button></span>
                </label>
              </div>

              <button 
                type="submit"
                disabled={loading}
                className="w-full bg-stone-900 text-white font-bold uppercase tracking-widest py-4 text-xs hover:bg-amber-700 transition-colors shadow-lg disabled:opacity-70 disabled:cursor-not-allowed flex justify-center items-center mt-4"
              >
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Create Account'}
              </button>
            </div>
          </form>

          <div className="mt-8 text-center border-t border-stone-200 pt-6">
            <p className="text-stone-500 font-light text-xs">
              Already have an account?{' '}
              <button 
                onClick={() => onNavigate('login')}
                className="text-stone-900 font-bold ml-1 hover:text-amber-700 transition-colors underline decoration-stone-300 underline-offset-4"
              >
                Sign In
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;