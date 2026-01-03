import React, { useState } from 'react';
import { Role } from './types';
import { UserView } from './views/UserView';
import { MerchantView } from './views/MerchantView';
import { AdminView } from './views/AdminView';
import { LayoutDashboard, ShoppingBag, Shield } from 'lucide-react';

export default function App() {
  const [currentRole, setCurrentRole] = useState<Role>(Role.USER);

  return (
    <div>
      {/* Role Switcher - Sticky Header for Demo Purposes */}
      <div className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur shadow-sm border-b border-gray-200 z-50 px-4 py-2 flex justify-between items-center">
        <div className="flex items-center gap-2 font-bold text-gray-800">
          <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center text-white">
            IM
          </div>
          <span className="hidden sm:inline">内蒙古租车行业协会</span>
        </div>
        
        <div className="flex bg-gray-100 p-1 rounded-lg">
          <button
            onClick={() => setCurrentRole(Role.USER)}
            className={`flex items-center gap-2 px-4 py-1.5 rounded-md text-sm font-medium transition-all ${
              currentRole === Role.USER ? 'bg-white shadow text-brand-600' : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <ShoppingBag size={14} /> 用户端
          </button>
          <button
            onClick={() => setCurrentRole(Role.MERCHANT)}
            className={`flex items-center gap-2 px-4 py-1.5 rounded-md text-sm font-medium transition-all ${
              currentRole === Role.MERCHANT ? 'bg-white shadow text-brand-600' : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <LayoutDashboard size={14} /> 商户端
          </button>
          <button
            onClick={() => setCurrentRole(Role.ADMIN)}
            className={`flex items-center gap-2 px-4 py-1.5 rounded-md text-sm font-medium transition-all ${
              currentRole === Role.ADMIN ? 'bg-white shadow text-brand-600' : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <Shield size={14} /> 监管端
          </button>
        </div>
      </div>

      {/* Main Content Spacer for Sticky Header */}
      <div className="pt-14">
        {currentRole === Role.USER && <UserView />}
        {currentRole === Role.MERCHANT && <MerchantView />}
        {currentRole === Role.ADMIN && <AdminView />}
      </div>
    </div>
  );
}