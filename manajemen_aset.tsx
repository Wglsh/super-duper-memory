import React, { useState, useEffect } from 'react';
import { LayoutDashboard, Package, Plus, Trash2, Mail, Bot, User, LogOut, BarChart3, ChevronLeft, ChevronRight } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export default function App() {
  const [appProfile, setAppProfile] = useState({ name: 'Admin', role: 'Admin', email: 'admin@perusahaan.com' });
  const [assets, setAssets] = useState([
    { id: 1, name: 'Laptop A1', category: 'Laptop', price: 15000000, location: 'Cabang Jakarta', type: 'owned', endDate: '2026-12-31' },
    { id: 2, name: 'Sewa Gedung Kios A', category: 'Sewa Gedung', price: 50000000, location: 'Cabang Bandung', type: 'lease', endDate: '2025-10-30' }
  ]);
  const [newAsset, setNewAsset] = useState({ name: '', category: 'Laptop', price: '', location: '', type: 'owned', purchaseDate: '', endDate: '' });
  const [showAddModal, setShowAddModal] = useState(false);
  const [aiChatHistory, setAiChatHistory] = useState([
    { role: 'model', text: 'Halo! Saya Asisten AI AssetFlow. Saya telah membaca data aset Anda. Ada yang bisa saya bantu analisis hari ini?' }
  ]);

  const GAS_WEB_APP_URL = 'URL_GAS_ANDA_DISINI';

  const calculateDaysRemaining = (endDate) => {
    const end = new Date(endDate);
    const now = new Date();
    return Math.ceil((end - now) / (1000 * 60 * 60 * 24));
  };

  const syncToGAS = async (action, payload) => {
    if (!GAS_WEB_APP_URL || GAS_WEB_APP_URL === 'URL_GAS_ANDA_DISINI') return;
    try {
      await fetch(GAS_WEB_APP_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action, payload })
      });
    } catch (error) {
      console.error("Gagal sinkronisasi ke GAS:", error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <nav className="w-64 bg-slate-900 text-white p-6">
        <h1 className="text-xl font-bold mb-8">AssetFlow</h1>
        <div className="space-y-4">
          <button className="w-full flex items-center gap-3 p-2 hover:bg-slate-800 rounded">
            <LayoutDashboard size={20} /> Dashboard
          </button>
          <button className="w-full flex items-center gap-3 p-2 hover:bg-slate-800 rounded">
            <Package size={20} /> Daftar Aset
          </button>
        </div>
      </nav>

      <main className="flex-1 p-8">
        <header className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-semibold">Dashboard Ringkasan</h2>
          <div className="bg-white p-2 px-4 rounded-full shadow-sm flex items-center gap-2">
            <User size={16} /> <span>{appProfile.name} ({appProfile.role})</span>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {assets.map((lease) => (
            lease.category === 'Sewa Gedung' && calculateDaysRemaining(lease.endDate) < 90 && (
              <div key={lease.id} className="bg-orange-50 border-l-4 border-orange-500 p-4 rounded shadow-sm">
                <h3 className="font-bold text-orange-900">Peringatan: {lease.name}</h3>
                <p className="text-sm text-orange-700">Masa sewa habis dalam {calculateDaysRemaining(lease.endDate)} hari!</p>
                <button 
                  onClick={() => syncToGAS("sendEmail", { emailTo: appProfile.email, subject: "Peringatan Sewa", body: "Segera perpanjang masa sewa." })}
                  className="mt-2 text-sm text-orange-600 flex items-center gap-1 font-semibold underline"
                >
                  <Mail size={14} /> Kirim Notifikasi Email
                </button>
              </div>
            )
          ))}
        </div>
      </main>
    </div>
  );
}