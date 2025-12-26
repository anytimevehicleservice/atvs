import React, { useEffect } from 'react';
import { CheckCircle, XCircle, X } from 'lucide-react';

interface ToastProps {
  message: string;
  type: 'success' | 'error';
  onClose: () => void;
}

const Toast: React.FC<ToastProps> = ({ message, type, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 5000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className="fixed inset-0 flex items-start justify-center z-[100] pointer-events-none pt-24">
      <div className={`pointer-events-auto flex items-start p-6 bg-white shadow-2xl border-l-4 ${
        type === 'success' ? 'border-amber-600' : 'border-red-600'
      } max-w-sm w-full animate-[slideInRightToCenter_0.6s_cubic-bezier(0.16,1,0.3,1)]`}>
        <div className="flex-shrink-0">
          {type === 'success' ? (
            <CheckCircle className="h-6 w-6 text-amber-600" />
          ) : (
            <XCircle className="h-6 w-6 text-red-600" />
          )}
        </div>
        <div className="ml-4 w-0 flex-1 pt-0.5">
          <p className="text-base font-serif font-bold text-stone-900">
            {type === 'success' ? 'Success' : 'Error'}
          </p>
          <p className="mt-2 text-sm text-stone-500 font-light leading-relaxed">
            {message}
          </p>
        </div>
        <div className="ml-4 flex-shrink-0 flex">
          <button
            onClick={onClose}
            className="bg-white rounded-md inline-flex text-stone-400 hover:text-stone-500 focus:outline-none"
          >
            <span className="sr-only">Close</span>
            <X className="h-5 w-5" />
          </button>
        </div>
      </div>
      <style>{`
        @keyframes slideInRightToCenter {
          from { opacity: 0; transform: translateX(100vw); }
          to { opacity: 1; transform: translateX(0); }
        }
      `}</style>
    </div>
  );
};

export default Toast;