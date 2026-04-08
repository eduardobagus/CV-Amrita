import React, { useState } from 'react';
import Login from './Login';
import Dashboard from './Dashboard'; 
import DataBarang from './DataBarang'; 
import Pemasok from './Pemasok'; 
import Konsumen from './Konsumen'; 
import BarangMasuk from './BarangMasuk'; 
import BarangKeluar from './BarangKeluar'; 
import MonitoringStok from './MonitoringStok';
import TambahBarang from './TambahBarang';
import Laporan from './Laporan';

const App = () => {
  const [activePage, setActivePage] = useState('login');

  const handleLogin = () => setActivePage('dashboard');
  const handleLogout = () => setActivePage('login');

  // Fungsi untuk mempermudah render halaman
  const renderPage = () => {
    switch (activePage) {
      case 'login':
        return <Login onLogin={handleLogin} />;
      case 'dashboard':
        return <Dashboard onNavigate={setActivePage} onLogout={handleLogout} />;
      case 'data-barang':
        return <DataBarang onNavigate={setActivePage} onLogout={handleLogout} />;
      case 'tambah-barang': // Tambahkan ini
        return <TambahBarang onNavigate={setActivePage} onLogout={handleLogout} />;
      case 'pemasok':
        return <Pemasok onNavigate={setActivePage} onLogout={handleLogout} />;
      case 'konsumen':
        return <Konsumen onNavigate={setActivePage} onLogout={handleLogout} />;
      case 'barang-masuk':
        return <BarangMasuk onNavigate={setActivePage} onLogout={handleLogout} />;
      case 'barang-keluar':
        return <BarangKeluar onNavigate={setActivePage} onLogout={handleLogout} />;
      case 'monitoring-stok':
        return <MonitoringStok onNavigate={setActivePage} onLogout={handleLogout} />;
      case 'laporan':
        return <Laporan onNavigate={setActivePage} onLogout={handleLogout} />;
      

      default:
        return <Dashboard onNavigate={setActivePage} onLogout={handleLogout} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] overflow-hidden">
      {renderPage()}
    </div>
  );
};

export default App;

