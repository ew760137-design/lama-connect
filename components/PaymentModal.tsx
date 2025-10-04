import React, { useState, useEffect } from 'react';
import { DataPlan, PaymentMethod } from '../types';
import { MtnIcon } from './icons/MtnIcon';
import { AirtelIcon } from './icons/AirtelIcon';

interface PaymentModalProps {
  plan: DataPlan | null;
  isOpen: boolean;
  onClose: () => void;
  onPaymentSuccess: () => void;
}

export const PaymentModal: React.FC<PaymentModalProps> = ({ plan, isOpen, onClose, onPaymentSuccess }) => {
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod>(PaymentMethod.MTN);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [isPaying, setIsPaying] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isOpen) {
      // Reset state on close
      setSelectedMethod(PaymentMethod.MTN);
      setPhoneNumber('');
      setIsPaying(false);
      setError('');
    }
  }, [isOpen]);

  if (!isOpen || !plan) return null;

  const handlePayment = () => {
    if (!/^(07[7-8]|07[5-6]|070)\d{7}$/.test(phoneNumber)) {
        setError('Please enter a valid Ugandan MTN or Airtel number.');
        return;
    }
    setError('');
    setIsPaying(true);
    // Simulate API call for payment
    setTimeout(() => {
      setIsPaying(false);
      onPaymentSuccess();
    }, 2500);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
      <div className="bg-gray-900 border border-gray-700 rounded-2xl shadow-2xl w-full max-w-md transform transition-all duration-300 scale-95 opacity-0 animate-fade-in-scale">
        <div className="p-6">
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-2xl font-bold text-gray-100">Complete Payment</h2>
              <p className="text-gray-400 mt-1">For {plan.name}</p>
            </div>
            <button onClick={onClose} className="text-gray-500 hover:text-gray-300">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          
          <div className="mt-6 text-center">
            <p className="text-lg font-medium text-gray-400">Total Amount</p>
            <p className="text-5xl font-extrabold text-gray-50 mt-2">
              {plan.price.toLocaleString()} UGX
            </p>
          </div>

          <div className="mt-8">
            <p className="font-semibold text-gray-200 mb-3">Select Payment Method</p>
            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={() => setSelectedMethod(PaymentMethod.MTN)}
                className={`flex flex-col items-center justify-center p-4 border rounded-lg transition-all duration-200 bg-gray-800 ${selectedMethod === PaymentMethod.MTN ? 'border-yellow-400 ring-2 ring-yellow-400' : 'border-gray-700 hover:border-yellow-400/50'}`}
              >
                <MtnIcon className="h-12 w-12"/>
                <span className="mt-2 font-semibold text-gray-200">MTN Mobile Money</span>
              </button>
              <button
                onClick={() => setSelectedMethod(PaymentMethod.AIRTEL)}
                className={`flex flex-col items-center justify-center p-4 border rounded-lg transition-all duration-200 bg-gray-800 ${selectedMethod === PaymentMethod.AIRTEL ? 'border-red-500 ring-2 ring-red-500' : 'border-gray-700 hover:border-red-500/50'}`}
              >
                <AirtelIcon className="h-12 w-12"/>
                <span className="mt-2 font-semibold text-gray-200">Airtel Money</span>
              </button>
            </div>
          </div>

          <div className="mt-6">
            <label htmlFor="phone" className="block text-sm font-medium text-gray-200">Phone Number</label>
            <div className="mt-1">
              <input
                type="tel"
                id="phone"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                placeholder="07..."
                className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-md shadow-sm placeholder-gray-500 focus:outline-none focus:ring-gray-500 focus:border-gray-500"
              />
            </div>
             {error && <p className="text-red-400 text-sm mt-2">{error}</p>}
          </div>

          <div className="mt-8">
            <button
              onClick={handlePayment}
              disabled={isPaying || !phoneNumber}
              className="w-full bg-gray-700 hover:bg-gray-600 text-white font-bold py-3 px-4 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 flex items-center justify-center"
            >
              {isPaying ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Processing...
                </>
              ) : `Pay ${plan.price.toLocaleString()} UGX`}
            </button>
          </div>
        </div>
      </div>
      <style>{`
        @keyframes fade-in-scale {
          from {
            transform: scale(0.95);
            opacity: 0;
          }
          to {
            transform: scale(1);
            opacity: 1;
          }
        }
        .animate-fade-in-scale {
          animation: fade-in-scale 0.3s ease-out forwards;
        }
      `}</style>
    </div>
  );
};