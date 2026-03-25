/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { 
  Activity, 
  Wallet, 
  Settings, 
  Share2, 
  ShieldCheck, 
  Zap, 
  Globe, 
  ArrowUpRight, 
  Smartphone,
  Wifi,
  Lock,
  Info,
  ChevronRight,
  TrendingUp,
  DollarSign
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from './lib/utils';
import { UserStats, AppSettings } from './types';

export default function App() {
  const [stats, setStats] = useState<UserStats>({
    balance: 12.45,
    dataSharedToday: 450,
    totalDataShared: 84.2,
    activeDevices: 1,
    referralEarnings: 2.10
  });

  const [settings, setSettings] = useState<AppSettings>({
    isSharing: false,
    dailyLimit: 2000,
    useOnlyWifi: true,
    maxSpeed: 10
  });

  const [activeTab, setActiveTab] = useState<'dashboard' | 'wallet' | 'settings'>('dashboard');

  // Simulate data sharing when active
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (settings.isSharing) {
      interval = setInterval(() => {
        setStats(prev => {
          const increment = Math.random() * 0.5; // Simulate 0-0.5 MB shared
          const moneyEarned = increment * 0.0001; // Very small amount per MB
          return {
            ...prev,
            dataSharedToday: prev.dataSharedToday + increment,
            totalDataShared: prev.totalDataShared + (increment / 1024),
            balance: prev.balance + moneyEarned
          };
        });
      }, 3000);
    }
    return () => clearInterval(interval);
  }, [settings.isSharing]);

  const toggleSharing = () => {
    setSettings(prev => ({ ...prev, isSharing: !prev.isSharing }));
  };

  return (
    <div className="min-h-screen bg-[#0A0A0B] text-white font-sans selection:bg-emerald-500/30">
      {/* Background Glows */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-emerald-500/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-500/10 blur-[120px] rounded-full" />
      </div>

      <div className="relative max-w-md mx-auto min-h-screen flex flex-col pb-24">
        {/* Header */}
        <header className="p-6 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(16,185,129,0.3)]">
              <Zap className="text-white fill-white" size={20} />
            </div>
            <h1 className="text-xl font-bold tracking-tight">DataMint</h1>
          </div>
          <button className="p-2 hover:bg-white/5 rounded-full transition-colors">
            <Info size={20} className="text-zinc-400" />
          </button>
        </header>

        <main className="flex-1 px-6 space-y-6">
          <AnimatePresence mode="wait">
            {activeTab === 'dashboard' && (
              <motion.div 
                key="dashboard"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                {/* Main Status Card */}
                <div className="bg-zinc-900/50 border border-white/5 rounded-3xl p-6 backdrop-blur-xl">
                  <div className="flex justify-between items-start mb-8">
                    <div>
                      <p className="text-zinc-400 text-sm font-medium mb-1">Current Balance</p>
                      <h2 className="text-4xl font-bold tracking-tight">
                        ${stats.balance.toFixed(2)}
                      </h2>
                    </div>
                    <div className="bg-emerald-500/10 text-emerald-400 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                      <TrendingUp size={12} />
                      +12%
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className={cn(
                          "w-3 h-3 rounded-full animate-pulse",
                          settings.isSharing ? "bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]" : "bg-zinc-600"
                        )} />
                        <span className="text-sm font-medium text-zinc-300">
                          {settings.isSharing ? "Sharing Active" : "Sharing Paused"}
                        </span>
                      </div>
                      <button 
                        onClick={toggleSharing}
                        className={cn(
                          "px-6 py-2.5 rounded-2xl font-bold text-sm transition-all active:scale-95",
                          settings.isSharing 
                            ? "bg-zinc-800 text-zinc-300 hover:bg-zinc-700" 
                            : "bg-emerald-500 text-white hover:bg-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.2)]"
                        )}
                      >
                        {settings.isSharing ? "Stop" : "Start Earning"}
                      </button>
                    </div>

                    {/* Progress Bar */}
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs font-medium text-zinc-500">
                        <span>Daily Progress</span>
                        <span>{Math.round((stats.dataSharedToday / settings.dailyLimit) * 100)}%</span>
                      </div>
                      <div className="h-2 bg-zinc-800 rounded-full overflow-hidden">
                        <motion.div 
                          className="h-full bg-emerald-500"
                          initial={{ width: 0 }}
                          animate={{ width: `${Math.min(100, (stats.dataSharedToday / settings.dailyLimit) * 100)}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Grid Stats */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-zinc-900/50 border border-white/5 rounded-3xl p-5 space-y-3">
                    <div className="w-10 h-10 bg-blue-500/10 rounded-2xl flex items-center justify-center text-blue-400">
                      <Activity size={20} />
                    </div>
                    <div>
                      <p className="text-zinc-500 text-xs font-medium">Shared Today</p>
                      <p className="text-lg font-bold">{stats.dataSharedToday.toFixed(1)} MB</p>
                    </div>
                  </div>
                  <div className="bg-zinc-900/50 border border-white/5 rounded-3xl p-5 space-y-3">
                    <div className="w-10 h-10 bg-purple-500/10 rounded-2xl flex items-center justify-center text-purple-400">
                      <Globe size={20} />
                    </div>
                    <div>
                      <p className="text-zinc-500 text-xs font-medium">Total Shared</p>
                      <p className="text-lg font-bold">{stats.totalDataShared.toFixed(1)} GB</p>
                    </div>
                  </div>
                </div>

                {/* Features List */}
                <div className="space-y-4">
                  <h3 className="text-sm font-bold text-zinc-500 uppercase tracking-wider px-1">Network Insights</h3>
                  <div className="space-y-3">
                    {[
                      { icon: Smartphone, label: 'Active Devices', value: stats.activeDevices, color: 'text-zinc-400' },
                      { icon: ShieldCheck, label: 'Security Status', value: 'Encrypted', color: 'text-emerald-400' },
                      { icon: Share2, label: 'Referral Bonus', value: '+$' + stats.referralEarnings.toFixed(2), color: 'text-blue-400' },
                    ].map((item, i) => (
                      <div key={i} className="flex items-center justify-between p-4 bg-zinc-900/30 border border-white/5 rounded-2xl">
                        <div className="flex items-center gap-3">
                          <item.icon size={18} className="text-zinc-500" />
                          <span className="text-sm font-medium text-zinc-300">{item.label}</span>
                        </div>
                        <span className={cn("text-sm font-bold", item.color)}>{item.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'wallet' && (
              <motion.div 
                key="wallet"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                <div className="bg-gradient-to-br from-emerald-500 to-emerald-700 rounded-3xl p-8 shadow-[0_20px_40px_rgba(16,185,129,0.2)]">
                  <p className="text-emerald-100/70 text-sm font-medium mb-2">Available for Payout</p>
                  <h2 className="text-5xl font-bold mb-8">${stats.balance.toFixed(2)}</h2>
                  <button className="w-full bg-white text-emerald-600 py-4 rounded-2xl font-bold shadow-xl active:scale-95 transition-transform">
                    Withdraw Funds
                  </button>
                </div>

                <div className="space-y-4">
                  <h3 className="text-sm font-bold text-zinc-500 uppercase tracking-wider px-1">Recent Activity</h3>
                  <div className="space-y-2">
                    {[
                      { type: 'Earnings', amount: '+ $0.42', date: 'Today, 10:30 AM' },
                      { type: 'Earnings', amount: '+ $1.15', date: 'Yesterday' },
                      { type: 'Referral', amount: '+ $2.10', date: 'Mar 22, 2026' },
                    ].map((tx, i) => (
                      <div key={i} className="flex items-center justify-between p-4 hover:bg-white/5 rounded-2xl transition-colors cursor-pointer">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 bg-zinc-800 rounded-xl flex items-center justify-center">
                            <ArrowUpRight size={18} className="text-emerald-400" />
                          </div>
                          <div>
                            <p className="text-sm font-bold">{tx.type}</p>
                            <p className="text-xs text-zinc-500">{tx.date}</p>
                          </div>
                        </div>
                        <span className="text-sm font-bold text-emerald-400">{tx.amount}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'settings' && (
              <motion.div 
                key="settings"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                <div className="space-y-4">
                  <h3 className="text-sm font-bold text-zinc-500 uppercase tracking-wider px-1">Sharing Preferences</h3>
                  <div className="bg-zinc-900/50 border border-white/5 rounded-3xl overflow-hidden">
                    <div className="p-4 flex items-center justify-between border-b border-white/5">
                      <div className="flex items-center gap-3">
                        <Wifi size={18} className="text-zinc-400" />
                        <div>
                          <p className="text-sm font-bold">Wi-Fi Only</p>
                          <p className="text-xs text-zinc-500">Don't use mobile data</p>
                        </div>
                      </div>
                      <button 
                        onClick={() => setSettings(s => ({ ...s, useOnlyWifi: !s.useOnlyWifi }))}
                        className={cn(
                          "w-12 h-6 rounded-full transition-colors relative",
                          settings.useOnlyWifi ? "bg-emerald-500" : "bg-zinc-700"
                        )}
                      >
                        <div className={cn(
                          "absolute top-1 w-4 h-4 bg-white rounded-full transition-all",
                          settings.useOnlyWifi ? "left-7" : "left-1"
                        )} />
                      </button>
                    </div>
                    <div className="p-4 flex items-center justify-between border-b border-white/5">
                      <div className="flex items-center gap-3">
                        <Lock size={18} className="text-zinc-400" />
                        <div>
                          <p className="text-sm font-bold">Privacy Mode</p>
                          <p className="text-xs text-zinc-500">Hide IP from partners</p>
                        </div>
                      </div>
                      <ChevronRight size={18} className="text-zinc-600" />
                    </div>
                    <div className="p-4 space-y-4">
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-3">
                          <Activity size={18} className="text-zinc-400" />
                          <p className="text-sm font-bold">Daily Limit</p>
                        </div>
                        <span className="text-sm font-bold text-emerald-400">{settings.dailyLimit} MB</span>
                      </div>
                      <input 
                        type="range" 
                        min="500" 
                        max="5000" 
                        step="500"
                        value={settings.dailyLimit}
                        onChange={(e) => setSettings(s => ({ ...s, dailyLimit: parseInt(e.target.value) }))}
                        className="w-full h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                      />
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-blue-500/10 border border-blue-500/20 rounded-3xl flex gap-4">
                  <Info className="text-blue-400 shrink-0" size={20} />
                  <p className="text-xs text-blue-200/70 leading-relaxed">
                    Sharing your bandwidth helps businesses perform web research and content delivery. Your personal data is never accessed.
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        {/* Bottom Navigation */}
        <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto p-4">
          <div className="bg-zinc-900/80 backdrop-blur-2xl border border-white/5 rounded-[32px] p-2 flex justify-around items-center shadow-2xl">
            {[
              { id: 'dashboard', icon: Activity, label: 'Home' },
              { id: 'wallet', icon: Wallet, label: 'Wallet' },
              { id: 'settings', icon: Settings, label: 'Settings' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={cn(
                  "flex flex-col items-center gap-1 px-6 py-3 rounded-2xl transition-all",
                  activeTab === tab.id ? "bg-white/5 text-emerald-400" : "text-zinc-500 hover:text-zinc-300"
                )}
              >
                <tab.icon size={20} />
                <span className="text-[10px] font-bold uppercase tracking-widest">{tab.label}</span>
              </button>
            ))}
          </div>
        </nav>
      </div>
    </div>
  );
}
