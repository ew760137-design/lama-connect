import React, { useState } from 'react';

const StatCard: React.FC<{ title: string; value: string; icon: React.ReactNode }> = ({ title, value, icon }) => (
    <div className="bg-gray-800 border border-gray-700 p-6 rounded-xl shadow-lg flex items-center space-x-4">
        <div className="bg-gray-700 text-gray-300 p-3 rounded-full">
            {icon}
        </div>
        <div>
            <p className="text-sm text-gray-400 font-medium">{title}</p>
            <p className="text-2xl font-bold text-gray-100">{value}</p>
        </div>
    </div>
);

interface AdminDashboardProps {
    totalRevenue: number;
    withdrawnAmount: number;
    onWithdraw: (amount: number) => void;
}


export const AdminDashboard: React.FC<AdminDashboardProps> = ({ totalRevenue, withdrawnAmount, onWithdraw }) => {
    const [isWithdrawing, setIsWithdrawing] = useState(false);
    const [withdrawalSuccess, setWithdrawalSuccess] = useState(false);
    const [showWithdrawalUI, setShowWithdrawalUI] = useState(false);
    const [withdrawalMethod, setWithdrawalMethod] = useState<'BANK' | 'MTN' | null>(null);
    const [pin, setPin] = useState('');
    const [pinError, setPinError] = useState('');
    const [successMessage, setSuccessMessage] = useState('');

    const UTL_SHARE_PERCENTAGE = 0.20;
    const utlShare = totalRevenue * UTL_SHARE_PERCENTAGE;
    const myTotalShare = totalRevenue * (1 - UTL_SHARE_PERCENTAGE);
    const availableForWithdrawal = myTotalShare - withdrawnAmount;

    const handleWithdrawalAction = () => {
        if (!showWithdrawalUI) {
            setShowWithdrawalUI(true);
            setWithdrawalSuccess(false); // Hide previous success message
            return;
        }

        setPinError('');
        if (!withdrawalMethod) {
            setPinError('Please select a withdrawal method.');
            return;
        }
        if (pin !== '251233') {
            setPinError('Incorrect PIN. Please try again.');
            return;
        }
        if (availableForWithdrawal <= 0) {
            setPinError('No funds available for withdrawal.');
            return;
        }

        setIsWithdrawing(true);
        setWithdrawalSuccess(false);
        const successMsg = `Success! Withdrawal of UGX ${availableForWithdrawal.toLocaleString()} via ${withdrawalMethod} initiated.`;

        setTimeout(() => {
            setIsWithdrawing(false);
            setWithdrawalSuccess(true);
            setSuccessMessage(successMsg);
            
            onWithdraw(availableForWithdrawal);
            
            // Reset state
            setShowWithdrawalUI(false);
            setPin('');
            setWithdrawalMethod(null);

            setTimeout(() => setWithdrawalSuccess(false), 5000);
        }, 2000);
    };

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <h2 className="text-3xl font-bold text-gray-100 mb-6">Admin Dashboard</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <StatCard title="Total Revenue" value={`UGX ${totalRevenue.toLocaleString()}`} icon={<DollarSignIcon />} />
                <StatCard title="Active Users" value="1,280" icon={<UsersIcon />} />
                <StatCard title="Uganda Telecom Share" value={`UGX ${utlShare.toLocaleString()}`} icon={<BriefcaseIcon />} />
                <StatCard title="Available for Withdrawal" value={`UGX ${Math.max(0, availableForWithdrawal).toLocaleString()}`} icon={<WalletIcon />} />
            </div>

            <div className="bg-gray-800 border border-gray-700 p-6 rounded-xl shadow-lg">
                <h3 className="text-xl font-semibold text-gray-100 mb-4">Withdraw Funds</h3>
                <p className="text-gray-400 mb-6">You are the only authorized user to withdraw funds. A secure PIN is required.</p>
                
                {withdrawalSuccess && (
                    <div className="bg-green-500/10 border border-green-500/30 text-green-400 px-4 py-3 rounded-lg relative mb-4" role="alert">
                        <span className="block sm:inline">{successMessage}</span>
                    </div>
                )}
                
                {showWithdrawalUI && (
                    <div className="mb-6 space-y-4 animate-fade-in">
                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2">1. Select Withdrawal Method</label>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <button onClick={() => setWithdrawalMethod('BANK')} className={`flex items-center space-x-3 p-4 border-2 rounded-lg transition-colors ${withdrawalMethod === 'BANK' ? 'bg-gray-700 border-gray-500' : 'bg-gray-900/50 border-gray-700 hover:border-gray-600'}`}>
                                    <BankIcon />
                                    <span className="font-semibold">Bank Transfer</span>
                                </button>
                                <button onClick={() => setWithdrawalMethod('MTN')} className={`flex items-center space-x-3 p-4 border-2 rounded-lg transition-colors ${withdrawalMethod === 'MTN' ? 'bg-gray-700 border-gray-500' : 'bg-gray-900/50 border-gray-700 hover:border-gray-600'}`}>
                                    <MtnMobileMoneyIcon />
                                    <span className="font-semibold">MTN Mobile Money</span>
                                </button>
                            </div>
                        </div>
                        <div>
                           <label htmlFor="pin" className="block text-sm font-medium text-gray-300 mb-2">2. Enter Secure PIN</label>
                           <input 
                                type="password"
                                id="pin"
                                value={pin}
                                onChange={(e) => setPin(e.target.value)}
                                maxLength={6}
                                placeholder="******"
                                className="w-full max-w-xs px-4 py-2 bg-gray-900 border border-gray-600 rounded-md shadow-sm placeholder-gray-500 focus:outline-none focus:ring-gray-500 focus:border-gray-500 tracking-widest text-lg text-center"
                           />
                           {pinError && <p className="text-red-400 text-sm mt-2">{pinError}</p>}
                        </div>
                    </div>
                )}

                <button 
                    onClick={handleWithdrawalAction}
                    disabled={isWithdrawing || (showWithdrawalUI ? false : availableForWithdrawal <= 0)}
                    className="bg-gray-700 hover:bg-gray-600 text-white font-bold py-3 px-6 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 flex items-center justify-center min-w-[220px]"
                >
                    {isWithdrawing ? (
                        <>
                            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Processing...
                        </>
                    ) : showWithdrawalUI ? 'Confirm Withdrawal' : 'Withdraw All Funds'}
                </button>

                {showWithdrawalUI && (
                    <button onClick={() => {
                        setShowWithdrawalUI(false);
                        setPinError('');
                        setPin('');
                        setWithdrawalMethod(null);
                    }} className="ml-4 text-gray-400 hover:text-gray-200 transition-colors text-sm">Cancel</button>
                )}
            </div>
             <style>{`
                @keyframes fade-in {
                from { opacity: 0; transform: translateY(-10px); }
                to { opacity: 1; transform: translateY(0); }
                }
                .animate-fade-in {
                animation: fade-in 0.3s ease-out forwards;
                }
            `}</style>
        </div>
    );
};


// Icon components
const DollarSignIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v.01" />
    </svg>
);
const UsersIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
    </svg>
);
const BriefcaseIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
);
const WalletIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
    </svg>
);

const BankIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M3 6h18M3 14h18M3 18h18M4 6l8 4 8-4M4 14l8 4 8-4" />
    </svg>
);

const MtnMobileMoneyIcon = () => (
     <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-yellow-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v.01" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
    </svg>
);