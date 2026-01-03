import React from 'react';
import { MERCHANT_STATS, CARS } from '../mockData';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Car, AlertCircle, Plus, Wallet, FileText, Settings } from 'lucide-react';

export const MerchantView: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 hidden md:flex flex-col">
        <div className="p-6 border-b border-gray-100">
          <h2 className="text-xl font-bold text-brand-900 flex items-center gap-2">
             <span>草原骑士租车</span>
          </h2>
          <p className="text-xs text-green-600 mt-1 flex items-center gap-1">
            <span className="w-2 h-2 bg-green-500 rounded-full"></span> 协会认证商户
          </p>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          <a href="#" className="flex items-center gap-3 px-4 py-3 bg-brand-50 text-brand-700 rounded-lg font-medium">
            <Wallet size={20} /> 经营概览
          </a>
          <a href="#" className="flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-lg font-medium">
            <Car size={20} /> 车队管理
          </a>
          <a href="#" className="flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-lg font-medium">
            <FileText size={20} /> 订单管理 <span className="ml-auto bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">3</span>
          </a>
          <a href="#" className="flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-lg font-medium">
            <Settings size={20} /> 系统设置
          </a>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        <header className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">商户管理后台</h1>
            <p className="text-gray-500">欢迎回来，店长。</p>
          </div>
          <button className="bg-brand-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-brand-700 transition">
            <Plus size={18} /> 添加车辆
          </button>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm text-gray-500 font-medium">总营收</p>
                <h3 className="text-3xl font-bold text-gray-900 mt-1">¥48,290</h3>
              </div>
              <div className="p-2 bg-green-100 text-green-600 rounded-lg">
                <Wallet size={24} />
              </div>
            </div>
            <p className="text-xs text-green-600 mt-4 font-medium">↑ 12% 较上月</p>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm text-gray-500 font-medium">在租车辆</p>
                <h3 className="text-3xl font-bold text-gray-900 mt-1">18 / {MERCHANT_STATS.activeCars}</h3>
              </div>
              <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
                <Car size={24} />
              </div>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-1.5 mt-4">
              <div className="bg-blue-600 h-1.5 rounded-full" style={{ width: '65%' }}></div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm text-gray-500 font-medium">待办事项</p>
                <h3 className="text-3xl font-bold text-gray-900 mt-1">5</h3>
              </div>
              <div className="p-2 bg-orange-100 text-orange-600 rounded-lg">
                <AlertCircle size={24} />
              </div>
            </div>
            <p className="text-xs text-gray-500 mt-4">3 辆待还, 2 辆维保</p>
          </div>
        </div>

        {/* Chart */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8">
          <h3 className="text-lg font-bold text-gray-900 mb-6">近7日营收趋势</h3>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={MERCHANT_STATS.revenue}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  itemStyle={{ color: '#0369a1', fontWeight: 600 }}
                />
                <Area type="monotone" dataKey="value" stroke="#0ea5e9" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Quick Fleet Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-6 border-b border-gray-100 flex justify-between items-center">
             <h3 className="text-lg font-bold text-gray-900">车队状态</h3>
             <button className="text-sm text-brand-600 font-medium hover:underline">查看全部</button>
          </div>
          <table className="w-full text-left text-sm text-gray-600">
            <thead className="bg-gray-50 text-xs uppercase font-semibold text-gray-500">
              <tr>
                <th className="px-6 py-4">车辆信息</th>
                <th className="px-6 py-4">车牌号</th>
                <th className="px-6 py-4">状态</th>
                <th className="px-6 py-4">当前位置</th>
                <th className="px-6 py-4 text-right">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {CARS.slice(0,3).map(car => (
                <tr key={car.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-medium text-gray-900">{car.brand} {car.model}</td>
                  <td className="px-6 py-4 font-mono">{car.licensePlate}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${
                      car.isAvailable ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
                    }`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${car.isAvailable ? 'bg-green-500' : 'bg-gray-500'}`}></span>
                      {car.isAvailable ? '空闲' : '已租'}
                    </span>
                  </td>
                  <td className="px-6 py-4">{car.location}</td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-brand-600 hover:text-brand-800 font-medium">管理</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
};