
import React, { useState } from 'react';
import { Search, ChevronDown, ChevronLeft, MapPin, Navigation, Phone, Locate, CarFront, Store, List } from 'lucide-react';
import { STATIONS, Station } from '../mockData';

interface StationSelectorProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (stationName: string) => void;
  cityName: string;
  type: 'pickup' | 'return';
}

export const StationSelector: React.FC<StationSelectorProps> = ({ isOpen, onClose, onSelect, cityName, type }) => {
  const [selectedStationId, setSelectedStationId] = useState<string>(STATIONS[0].id);
  const [activeTab, setActiveTab] = useState<'airport' | 'hot' | 'filter'>('airport');

  if (!isOpen) return null;

  const selectedStation = STATIONS.find(s => s.id === selectedStationId) || STATIONS[0];

  const handleSelect = () => {
    onSelect(selectedStation.name);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[70] bg-gray-50 flex flex-col animate-in slide-in-from-right duration-300">
      
      {/* 1. Top Search Bar */}
      <div className="bg-white px-3 py-2 flex items-center gap-3 shadow-[0_1px_2px_rgba(0,0,0,0.05)] z-20">
        <div className="flex items-center gap-1 font-bold text-gray-800 text-sm whitespace-nowrap pl-1">
          {cityName} <ChevronDown size={14} className="text-gray-500" />
        </div>
        <div className="flex-1 bg-[#F5F5F5] rounded-full flex items-center px-3 py-1.5">
           <Search size={14} className="text-gray-400 mr-2" />
           <input 
             type="text" 
             placeholder="请输入地址搜索网点" 
             className="bg-transparent border-none outline-none text-sm w-full placeholder-gray-400"
           />
        </div>
        <div className="text-gray-600 text-sm font-medium whitespace-nowrap pr-1 flex items-center gap-1">
          <span className="text-xs">网点列表</span>
        </div>
      </div>

      {/* 2. Tabs */}
      <div className="bg-white px-2 py-2 flex items-center justify-between text-sm font-medium border-b border-gray-100 z-20">
         <div className="flex gap-6 px-2">
            <div 
              onClick={() => setActiveTab('airport')}
              className={`pb-1 transition-all ${activeTab === 'airport' ? 'text-brand-600 font-bold border-b-2 border-brand-600' : 'text-gray-500'}`}
            >
              机场/车站
              {activeTab === 'airport' && <span className="text-[10px] bg-red-500 text-white px-1 rounded-full absolute ml-1 -mt-2 scale-75">荐</span>}
            </div>
            <div 
              onClick={() => setActiveTab('hot')}
              className={`pb-1 transition-all ${activeTab === 'hot' ? 'text-brand-600 font-bold border-b-2 border-brand-600' : 'text-gray-500'}`}
            >
              热门网点
            </div>
         </div>
         <div className="flex items-center gap-1 text-gray-500 px-2 text-xs bg-white border-l border-gray-100 pl-4">
           位置筛选 <ChevronDown size={12} />
         </div>
      </div>

      {/* 3. Quick Chips (Scrollable) */}
      <div className="bg-gradient-to-b from-white/90 to-transparent absolute top-[98px] left-0 right-0 z-20 py-2 px-4 flex gap-2 overflow-x-auto no-scrollbar pointer-events-none">
        <div 
           onClick={() => setSelectedStationId('s2')}
           className={`pointer-events-auto border rounded-full px-3 py-1.5 text-xs font-medium flex items-center gap-1 shadow-sm whitespace-nowrap transition-colors cursor-pointer
             ${selectedStationId === 's2' ? 'bg-brand-50 border-brand-500 text-brand-700' : 'bg-white border-gray-200 text-gray-600'}
           `}
        >
          <CarFront size={12} className={selectedStationId === 's2' ? 'text-brand-500' : 'text-gray-400'} /> 
          南京禄口机场T2服务点 
          <span className="bg-[#FF6B00] text-white text-[10px] px-1 rounded ml-1 scale-90">24h</span>
        </div>
        <div 
           onClick={() => setSelectedStationId('s2')}
           className={`pointer-events-auto border rounded-full px-3 py-1.5 text-xs font-medium flex items-center gap-1 shadow-sm whitespace-nowrap transition-colors cursor-pointer
             ${selectedStationId === 'T1' ? 'bg-brand-50 border-brand-500 text-brand-700' : 'bg-white border-gray-200 text-gray-600'}
           `}
        >
          <CarFront size={12} className="text-gray-400" /> 南京禄口机场T1服务点
        </div>
      </div>

      {/* 4. Map Container */}
      <div className="flex-1 relative bg-[#EBEBEB] overflow-hidden">
        {/* Mock Map Background */}
        <div 
           className="absolute inset-0 bg-cover bg-center"
           style={{ backgroundImage: `url('https://api.mapbox.com/styles/v1/mapbox/streets-v11/static/118.7969,32.0603,11,0/800x1000?access_token=pk.mock')` }}
        >
           <div className="w-full h-full bg-[#f2f1ed] relative overflow-hidden">
              {/* Decorative Map Elements */}
              <div className="absolute top-0 left-1/4 w-3 h-[120%] bg-white border-l border-r border-gray-300 transform -rotate-12"></div>
              <div className="absolute top-1/2 left-0 w-full h-4 bg-white border-t border-b border-gray-300 transform rotate-3"></div>
              <div className="absolute bottom-1/4 right-0 w-[60%] h-[50%] bg-[#A3CCFF] opacity-20 rounded-full blur-3xl"></div>
              
              {/* Pins */}
              {STATIONS.map((station) => (
                <div 
                  key={station.id}
                  onClick={() => setSelectedStationId(station.id)}
                  className={`absolute transition-all duration-300 cursor-pointer transform -translate-x-1/2 -translate-y-full`}
                  style={{ left: `${station.coordinate.x}%`, top: `${station.coordinate.y}%` }}
                >
                   {/* Selected Info Bubble */}
                   {selectedStationId === station.id && (
                     <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 flex flex-col items-center z-20">
                       <div className="bg-white px-3 py-2 rounded-lg shadow-lg flex items-center gap-2 whitespace-nowrap border border-gray-100">
                          <div className="bg-brand-600 text-white text-[10px] font-bold px-1 rounded-sm">距您{station.distance}</div>
                          <span className="text-xs font-bold text-gray-800">{station.name.replace('服务点','').replace('自助点','')}</span>
                          <ChevronLeft size={12} className="rotate-180 text-gray-400" />
                       </div>
                       {/* Arrow pointing down */}
                       <div className="w-2 h-2 bg-white rotate-45 -mt-1 shadow-sm"></div>
                     </div>
                   )}
                   
                   {/* Icon Pin */}
                   <div className={`relative flex items-center justify-center transition-all duration-300
                      ${selectedStationId === station.id ? 'scale-110 z-10' : 'scale-90 z-0 opacity-90'}
                   `}>
                      <div className={`
                        w-8 h-10 bg-gradient-to-b rounded-full rounded-br-none transform -rotate-45 shadow-lg border-[2px] border-white flex items-center justify-center
                        ${selectedStationId === station.id ? 'from-brand-500 to-brand-600 scale-125' : 'from-blue-400 to-blue-500'}
                      `}>
                         <div className="transform rotate-45">
                           {station.type.includes('self') ? <CarFront size={14} className="text-white" /> : <Store size={14} className="text-white" />}
                         </div>
                      </div>
                      <div className="absolute -bottom-1 w-6 h-2 bg-black/20 rounded-full blur-[2px]"></div>
                   </div>
                </div>
              ))}

              {/* User Location Control */}
              <div className="absolute bottom-8 right-4 flex flex-col gap-3">
                 <div className="bg-white p-2.5 rounded-lg shadow-md active:bg-gray-50 text-gray-700">
                    <Locate size={20} />
                 </div>
              </div>
              
              {/* Back Button Overlay */}
              <button 
                onClick={onClose}
                className="absolute bottom-8 left-4 bg-white px-4 py-2 rounded-full shadow-md text-sm font-medium text-gray-700 flex items-center gap-1"
              >
                <ChevronLeft size={16} /> 返回
              </button>
           </div>
        </div>
      </div>

      {/* 5. Bottom Detail Card */}
      <div className="bg-white rounded-t-2xl shadow-[0_-4px_20px_-5px_rgba(0,0,0,0.1)] p-5 pb-8 z-30 transition-transform duration-300 relative">
         {/* Decorative Drag Handle */}
         <div className="absolute top-2 left-1/2 -translate-x-1/2 w-8 h-1 bg-gray-200 rounded-full"></div>

         <div className="flex justify-between items-start mb-1 mt-2">
            <h3 className="text-lg font-bold text-gray-900 flex-1 pr-4 leading-tight">
              {selectedStation.name}
            </h3>
            <ChevronLeft size={20} className="rotate-180 text-gray-300 mt-1 shrink-0" />
         </div>

         {/* Info Row */}
         <div className="flex items-center text-xs text-gray-500 mb-3 gap-2">
            <span className="text-brand-600 bg-brand-50 px-1 rounded">营业时间: {selectedStation.openTime}</span>
            <span className="w-px h-3 bg-gray-200"></span>
            <span>距您 {selectedStation.distance}</span>
         </div>
         
         <div className="text-xs text-gray-400 mb-4 line-clamp-1">
            {selectedStation.address}
         </div>

         {/* Tags */}
         <div className="flex flex-wrap gap-2 mb-5">
             {selectedStation.tags.map((tag, idx) => (
               <span 
                 key={tag} 
                 className={`flex items-center gap-1 text-[10px] px-2 py-1 rounded border
                   ${idx === 0 ? 'bg-orange-50 border-orange-100 text-orange-600' : 'bg-gray-50 border-gray-100 text-gray-500'}
                 `}
               >
                 {tag}
               </span>
             ))}
         </div>

         {/* Main Actions */}
         <div className="flex items-center gap-3">
             <button 
               onClick={handleSelect}
               className="flex-1 bg-[#FED704] hover:bg-[#FCD000] active:scale-[0.98] text-black font-bold py-3.5 rounded-xl shadow-sm transition-all text-center text-base"
             >
               设为{type === 'pickup' ? '取车' : '还车'}网点
             </button>
             
             <div className="flex gap-2 shrink-0">
                <button className="flex flex-col items-center justify-center w-12 gap-1 active:opacity-70">
                   <div className="w-9 h-9 rounded-full border border-gray-100 bg-white shadow-sm flex items-center justify-center">
                      <Navigation size={18} className="text-blue-600 fill-blue-50" />
                   </div>
                   <span className="text-[10px] text-gray-500 font-medium">导航</span>
                </button>
                <button className="flex flex-col items-center justify-center w-12 gap-1 active:opacity-70">
                   <div className="w-9 h-9 rounded-full border border-gray-100 bg-white shadow-sm flex items-center justify-center">
                      <Phone size={18} className="text-gray-600" />
                   </div>
                   <span className="text-[10px] text-gray-500 font-medium">电话</span>
                </button>
             </div>
         </div>
      </div>

    </div>
  );
};
