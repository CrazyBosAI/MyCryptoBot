
import React, { useState } from 'react';
import { mockUser } from '../services/mockData';

const Subscription: React.FC = () => {
  const [promoCode, setPromoCode] = useState('');
  const [isApplying, setIsApplying] = useState(false);
  const [applied, setApplied] = useState(false);

  const plans = [
    { name: 'FREE', price: '$0', features: ['1 Active Bot', 'Binance Support', 'Standard Speed'], current: mockUser.subscriptionStatus === 'FREE' },
    { name: 'PRO', price: '$49', features: ['10 Active Bots', 'All Exchanges', 'High Frequency', 'Signal Webhooks'], current: mockUser.subscriptionStatus === 'PRO' },
    { id: 'elite', name: 'ENTERPRISE', price: '$149', features: ['Unlimited Bots', 'Dedicated Server', 'Priority API', 'Admin Panel'], current: mockUser.subscriptionStatus === 'ENTERPRISE' },
  ];

  const handleApplyPromo = () => {
    if (!promoCode) return;
    setIsApplying(true);
    // Simulate API call
    setTimeout(() => {
      setIsApplying(false);
      setApplied(true);
      alert('Promo Code Applied: 20% discount activated!');
    }, 800);
  };

  return (
    <div className="p-4 space-y-8 animate-fade-in pb-24 text-white">
      <div className="text-center py-6">
        <i className="fa-solid fa-gem text-5xl text-purple-400 mb-4"></i>
        <h2 className="text-2xl font-black">Membership Plans</h2>
        <p className="text-gray-500 text-sm">Upgrade to unlock advanced trading algorithms</p>
      </div>

      {/* Promo Code Section */}
      <div className="bg-[#1a1d2e] border border-[#2d324a] rounded-3xl p-5 shadow-xl">
        <label className="block text-[10px] font-bold text-gray-500 uppercase mb-3">Have a Promo Code?</label>
        <div className="flex space-x-2">
          <input 
            type="text" 
            value={promoCode}
            onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
            placeholder="ENTER CODE"
            disabled={applied}
            className="flex-1 bg-[#0f111a] border border-[#2d324a] rounded-xl px-4 py-3 text-sm font-bold focus:border-yellow-500 outline-none transition-all disabled:opacity-50" 
          />
          <button 
            onClick={handleApplyPromo}
            disabled={isApplying || applied || !promoCode}
            className={`px-6 rounded-xl font-black text-xs uppercase transition-all ${applied ? 'bg-emerald-500 text-white' : 'bg-yellow-500 text-black active:scale-95 disabled:opacity-50'}`}
          >
            {isApplying ? <i className="fa-solid fa-spinner fa-spin"></i> : applied ? <i className="fa-solid fa-check"></i> : 'Apply'}
          </button>
        </div>
        {applied && <p className="text-[10px] text-emerald-400 font-bold mt-2 uppercase">Promo code active: 20% discount applied to all plans</p>}
      </div>

      <div className="space-y-6">
        {plans.map(plan => (
          <div key={plan.name} className={`relative bg-[#1a1d2e] border-2 rounded-3xl p-6 shadow-2xl transition-all ${plan.current ? 'border-yellow-500' : 'border-[#2d324a]'}`}>
            {plan.current && (
              <div className="absolute top-0 right-6 -translate-y-1/2 bg-yellow-500 text-black text-[10px] font-black px-3 py-1 rounded-full uppercase">Current Plan</div>
            )}
            <div className="flex justify-between items-end mb-6">
              <div>
                <h3 className="text-xl font-black">{plan.name}</h3>
                <p className="text-yellow-500 text-sm font-bold">Monthly Billing</p>
              </div>
              <div className="text-right">
                <p className="text-3xl font-black">{applied ? `$${(parseInt(plan.price.replace('$','')) * 0.8).toFixed(0)}` : plan.price}</p>
                <p className="text-gray-500 text-[10px] font-bold uppercase">per month</p>
              </div>
            </div>
            <ul className="space-y-3 mb-8">
              {plan.features.map(f => (
                <li key={f} className="flex items-center space-x-3 text-xs font-bold text-gray-300">
                  <i className="fa-solid fa-check text-emerald-400"></i>
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            <button disabled={plan.current} className={`w-full py-4 rounded-2xl font-black text-sm uppercase tracking-widest transition-all ${plan.current ? 'bg-white/10 text-white cursor-default' : 'bg-yellow-500 text-black shadow-lg shadow-yellow-500/20 active:scale-95'}`}>
              {plan.current ? 'Active' : 'Upgrade Now'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Subscription;
