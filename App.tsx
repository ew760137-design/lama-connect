import React, { useState, useEffect } from 'react';
import { DataPlan, AppView, ActivePlanInfo } from './types';
import { Header } from './components/Header';
import { PlanCard } from './components/PlanCard';
import { PaymentModal } from './components/PaymentModal';
import { AdminDashboard } from './components/AdminDashboard';
import { Footer } from './components/Footer';
import { DataUsage } from './components/DataUsage';

const dataPlans: DataPlan[] = [
  {
    id: 1,
    name: 'Hourly Pass',
    duration: '5 Hours',
    durationHours: 5,
    price: 1000,
    description: 'A quick boost of unlimited data for a few hours of intense usage.',
    color: 'bg-gray-600',
  },
  {
    id: 2,
    name: 'Daily Unlimited',
    duration: '24 Hours',
    durationHours: 24,
    price: 2500,
    description: 'Perfect for a full day of non-stop streaming, gaming, and browsing.',
    color: 'bg-gray-600',
  },
  {
    id: 3,
    name: 'Weekly Unlimited',
    duration: '7 Days',
    durationHours: 7 * 24,
    price: 7500,
    description: 'Stay connected all week long with our most popular unlimited plan.',
    color: 'bg-gray-600',
  },
  {
    id: 4,
    name: 'Monthly Unlimited',
    duration: '30 Days',
    durationHours: 30 * 24,
    price: 25000,
    description: 'The ultimate data solution. Worry-free internet for the whole month.',
    color: 'bg-gray-600',
  },
];

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.USER);
  const [selectedPlan, setSelectedPlan] = useState<DataPlan | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [planExpired, setPlanExpired] = useState(false);
  const [timeLeft, setTimeLeft] = useState('');

  const [activePlan, setActivePlan] = useState<ActivePlanInfo | null>(() => {
    const saved = localStorage.getItem('activePlan');
    if (!saved) return null;
    const parsed = JSON.parse(saved);
    // Ensure expiry is a number
    return parsed.expiryTime > new Date().getTime() ? parsed : null;
  });

  const [totalRevenue, setTotalRevenue] = useState<number>(() => {
    const saved = localStorage.getItem('totalRevenue');
    return saved ? JSON.parse(saved) : 12540000; // Start with initial revenue
  });

  const [withdrawnAmount, setWithdrawnAmount] = useState<number>(() => {
    const saved = localStorage.getItem('withdrawnAmount');
    return saved ? JSON.parse(saved) : 0;
  });

  useEffect(() => {
    if (activePlan) {
      localStorage.setItem('activePlan', JSON.stringify(activePlan));
    } else {
      localStorage.removeItem('activePlan');
    }
  }, [activePlan]);

  useEffect(() => {
    localStorage.setItem('totalRevenue', JSON.stringify(totalRevenue));
  }, [totalRevenue]);

  useEffect(() => {
    localStorage.setItem('withdrawnAmount', JSON.stringify(withdrawnAmount));
  }, [withdrawnAmount]);

  useEffect(() => {
    if (!activePlan) {
      setTimeLeft('');
      return;
    }

    const intervalId = setInterval(() => {
      const now = new Date().getTime();
      const distance = activePlan.expiryTime - now;

      if (distance < 0) {
        clearInterval(intervalId);
        setActivePlan(null);
        setPlanExpired(true);
        setTimeout(() => setPlanExpired(false), 5000);
        return;
      }

      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      let timeString = '';
      if (days > 0) timeString += `${days}d `;
      timeString += `${String(hours).padStart(2, '0')}:`;
      timeString += `${String(minutes).padStart(2, '0')}:`;
      timeString += `${String(seconds).padStart(2, '0')}`;

      setTimeLeft(timeString.trim());
    }, 1000);

    return () => clearInterval(intervalId);
  }, [activePlan]);
  
  useEffect(() => {
    if (!activePlan) return;

    const usageInterval = setInterval(() => {
      setActivePlan(prev => {
        if (!prev) return null;
        const usageIncrement = Math.random() * (0.1 - 0.01) + 0.01;
        return {
          ...prev,
          currentUsageMB: (prev.currentUsageMB || 0) + usageIncrement,
        };
      });
    }, 1000);

    return () => clearInterval(usageInterval);
  }, [activePlan?.plan.id]);

  const handleActivate = (plan: DataPlan) => {
    setSelectedPlan(plan);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedPlan(null);
  };

  const handlePaymentSuccess = () => {
    if (!selectedPlan) return;
    const expiryTime = new Date().getTime() + selectedPlan.durationHours * 60 * 60 * 1000;
    setActivePlan({ plan: selectedPlan, expiryTime, currentUsageMB: 0 });
    setTotalRevenue(prev => prev + selectedPlan.price);
    setIsModalOpen(false);
    setSelectedPlan(null);
    setPaymentSuccess(true);
    setTimeout(() => {
      setPaymentSuccess(false);
    }, 4000);
  };

  const handleWithdrawal = (amount: number) => {
    setWithdrawnAmount(prev => prev + amount);
  };

  const UserView = () => (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-extrabold text-gray-100 sm:text-5xl">
          Unlimited Data Plans
        </h2>
        <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-400">
          On the <span className="font-semibold text-gray-300">Uganda Telecom Network</span>
        </p>
      </div>

      {planExpired && (
        <div className="bg-yellow-500/10 border-l-4 border-yellow-500 text-yellow-300 p-4 rounded-md shadow-md mb-8" role="alert">
          <p className="font-bold">Data Plan Expired</p>
          <p>Your previous plan has ended. Please select a new one to stay connected.</p>
        </div>
      )}

      {paymentSuccess && (
        <div className="bg-green-500/10 border-l-4 border-green-500 text-green-300 p-4 rounded-md shadow-md mb-8" role="alert">
          <p className="font-bold">Payment Successful!</p>
          <p>Your {activePlan?.plan.name} plan is now active. Enjoy your unlimited data!</p>
        </div>
      )}

      {activePlan && !paymentSuccess && (
         <div className="space-y-6 mb-8">
            <div className="bg-gray-800/50 border-l-4 border-gray-600 text-gray-300 p-4 rounded-md shadow-md text-center" role="alert">
                <p className="font-bold text-lg">Active Plan: {activePlan.plan.name}</p>
                <p className="text-3xl font-mono tracking-wider mt-2">{timeLeft}</p>
                <p className="text-sm text-gray-400">Time Remaining</p>
            </div>
            <DataUsage usage={activePlan.currentUsageMB} />
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {dataPlans.map((plan) => (
          <PlanCard 
            key={plan.id} 
            plan={plan} 
            onActivate={handleActivate} 
            isActive={activePlan?.plan.id === plan.id}
            isAnyPlanActive={!!activePlan}
          />
        ))}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col">
      <Header 
        currentView={currentView} 
        onViewChange={setCurrentView} 
        isDataActive={!!activePlan}
      />
      <main className="flex-grow">
        {currentView === AppView.USER ? <UserView /> : <AdminDashboard totalRevenue={totalRevenue} withdrawnAmount={withdrawnAmount} onWithdraw={handleWithdrawal} />}
      </main>
      <PaymentModal
        plan={selectedPlan}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onPaymentSuccess={handlePaymentSuccess}
      />
      <Footer />
    </div>
  );
};

export default App;
