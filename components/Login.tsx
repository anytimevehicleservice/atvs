import React, { useState } from 'react';
import { ArrowLeft, Loader2, AlertCircle } from 'lucide-react';
import { supabase } from '../lib/supabaseClient';

interface LoginProps {
  onNavigate: (page: string) => void;
}

const Login: React.FC<LoginProps> = ({ onNavigate }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (signInError) throw signInError;

      // Successful login will be detected by the auth state listener in App.tsx
      onNavigate('account');
    } catch (err: any) {
      setError(err.message || 'Invalid login credentials');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-stone-50">
      {/* Left Side - Image */}
      <div className="hidden lg:block lg:w-1/2 relative overflow-hidden">
        <img 
          src="https://res.cloudinary.com/dolg49ujj/image/upload/v1766657684/bus_bssobv.jpg" 
          alt="ATVS Premium Travel Service" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-stone-900/50 mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-stone-900/90 via-stone-900/20 to-transparent"></div>
        
        <div className="absolute bottom-0 left-0 p-16 text-white">
          <div className="flex items-center mb-6">
             <img 
               src="https://res.cloudinary.com/dolg49ujj/image/upload/v1766659933/atvs_log_stp7ih.png" 
               alt="ATVS Logo" 
               className="h-32 w-auto object-contain invert brightness-200"
             />
          </div>
          <h2 className="text-4xl font-serif mb-4">Welcome Back.</h2>
          <p className="text-stone-300 font-light text-lg max-w-md leading-relaxed">
            Sign in to manage your reservations, access exclusive fleet options, and view your personalized itinerary across Nepal.
          </p>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12 lg:p-24 relative">
        <button 
          onClick={() => onNavigate('home')}
          className="absolute top-8 left-8 lg:top-12 lg:left-12 flex items-center text-stone-900 hover:text-amber-700 transition-colors uppercase tracking-widest text-xs font-bold bg-white/50 backdrop-blur-sm px-4 py-2 border border-stone-200 shadow-sm"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Home
        </button>

        <div className="w-full max-w-md">
          <div className="mb-10">
            <h1 className="text-4xl font-serif text-stone-900 mb-2">Login</h1>
            <p className="text-stone-500 font-light">Enter your credentials to access your ATVS account.</p>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 flex items-start rounded-md">
              <AlertCircle className="h-5 w-5 text-red-500 mr-2 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-red-700">{error}</p>
            </div>
          )}

          <form onSubmit={handleLogin}>
            <div className="space-y-6">
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-stone-500 mb-2">Email Address</label>
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full bg-white border-b border-stone-300 py-3 text-stone-900 focus:outline-none focus:border-stone-900 transition-colors placeholder-stone-300" 
                  placeholder="name@example.com"
                />
              </div>
              
              <div>
                <div className="flex justify-between items-center mb-2">
                   <label className="block text-xs font-bold uppercase tracking-widest text-stone-500">Password</label>
                   <button type="button" className="text-xs text-stone-400 hover:text-stone-900">Forgot Password?</button>
                </div>
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full bg-white border-b border-stone-300 py-3 text-stone-900 focus:outline-none focus:border-stone-900 transition-colors placeholder-stone-300" 
                  placeholder="••••••••"
                />
              </div>

              <button 
                type="submit"
                disabled={loading}
                className="w-full bg-stone-900 text-white font-bold uppercase tracking-widest py-4 text-xs hover:bg-amber-700 transition-colors shadow-lg disabled:opacity-70 disabled:cursor-not-allowed flex justify-center items-center"
              >
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Sign In'}
              </button>
            </div>
          </form>

          <div className="mt-10 text-center border-t border-stone-200 pt-8">
            <p className="text-stone-500 font-light text-sm">
              Not a member yet?{' '}
              <button 
                onClick={() => onNavigate('register')}
                className="text-stone-900 font-bold ml-1 hover:text-amber-700 transition-colors underline decoration-stone-300 underline-offset-4"
              >
                Register
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;