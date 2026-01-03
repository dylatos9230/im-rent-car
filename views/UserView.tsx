
import React, { useState, useEffect, useRef } from 'react';
import { CITIES, STATIONS } from '../mockData';
import { CitySelector } from '../components/CitySelector';
import { StationSelector } from '../components/StationSelector';
import { ShieldCheck, X, ChevronDown, Check, ChevronRight, ChevronLeft, ArrowUpDown, Circle, CheckCircle2 } from 'lucide-react';

// --- Helper Functions & Constants ---
const getDaysInMonth = (year: number, month: number) => new Date(year, month + 1, 0).getDate();
const getFirstDayOfMonth = (year: number, month: number) => new Date(year, month, 1).getDay();
const formatDateKey = (year: number, month: number, day: number) => `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;

const TIME_SLOTS = Array.from({ length: 48 }).map((_, i) => {
  const h = Math.floor(i / 2);
  const m = i % 2 === 0 ? '00' : '30';
  return `${String(h).padStart(2, '0')}:${m}`;
});

// --- TimeWheel Component ---
interface TimeWheelProps {
  value: string;
  onChange: (val: string) => void;
  items: string[];
  title: string;
}

const TimeWheel: React.FC<TimeWheelProps> = ({ value, onChange, items, title }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const itemHeight = 40; // Height of each time slot

  // Initial scroll position
  useEffect(() => {
    if (containerRef.current) {
      const index = items.indexOf(value);
      if (index !== -1) {
        containerRef.current.scrollTop = index * itemHeight;
      }
    }
  }, []); // Run once on mount

  const handleScroll = () => {
    if (containerRef.current) {
      const scrollTop = containerRef.current.scrollTop;
      const index = Math.round(scrollTop / itemHeight);
      if (index >= 0 && index < items.length) {
         const newValue = items[index];
         if (newValue !== value) {
            onChange(newValue);
         }
      }
    }
  };

  return (
    <div className="flex flex-col items-center w-full">
      <h4 className="font-bold text-sm mb-2 text-gray-800">{title}</h4>
      <div className="relative h-[120px] w-full max-w-[140px] mx-auto overflow-hidden bg-white">
        {/* Selection Indicator Lines */}
        <div className="absolute top-[40px] left-0 right-0 h-[40px] border-t border-b border-brand-200 pointer-events-none z-10 bg-brand-50/30"></div>
        
        {/* Gradients for 3D effect */}
        <div className="absolute top-0 left-0 right-0 h-[40px] bg-gradient-to-b from-white to-transparent z-20 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 right-0 h-[40px] bg-gradient-to-t from-white to-transparent z-20 pointer-events-none"></div>
        
        {/* Scroll Container */}
        <div 
          ref={containerRef}
          onScroll={handleScroll}
          className="h-full overflow-y-auto snap-y snap-mandatory scroll-smooth no-scrollbar py-[40px]"
          style={{ 
            scrollbarWidth: 'none', 
            msOverflowStyle: 'none',
          }}
        >
          {items.map((item) => (
            <div 
              key={item} 
              className={`h-[40px] flex items-center justify-center snap-center transition-all duration-200 cursor-pointer select-none
                ${item === value ? 'text-xl font-bold text-brand-700 scale-110' : 'text-gray-400 text-sm'}`}
              onClick={() => {
                onChange(item);
                if (containerRef.current) {
                  const index = items.indexOf(item);
                  containerRef.current.scrollTo({ top: index * itemHeight, behavior: 'smooth' });
                }
              }}
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// --- DateSelector Component (Full Screen Page) ---
interface DateSelectorProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (start: string, end: string, pickupTime: string, returnTime: string) => void;
  initialStartDate: string;
  initialEndDate: string;
}

const DateSelector: React.FC<DateSelectorProps> = ({ isOpen, onClose, onConfirm, initialStartDate, initialEndDate }) => {
  if (!isOpen) return null;

  const [localStartDate, setLocalStartDate] = useState(initialStartDate);
  const [localEndDate, setLocalEndDate] = useState(initialEndDate);
  const [pickupTime, setPickupTime] = useState("10:00");
  const [returnTime, setReturnTime] = useState("10:00");
  
  const [selectionStep, setSelectionStep] = useState<'start' | 'end'>('start');

  const today = new Date();
  const currentYear = today.getFullYear();
  const currentMonth = today.getMonth();

  // Reset view when opening
  useEffect(() => {
    if (isOpen) {
      setLocalStartDate(initialStartDate);
      setLocalEndDate(initialEndDate);
    }
  }, [isOpen, initialStartDate, initialEndDate]);

  const monthsToRender = [0, 1, 2].map(offset => {
    const d = new Date(currentYear, currentMonth + offset, 1);
    return {
      year: d.getFullYear(),
      month: d.getMonth(),
      days: getDaysInMonth(d.getFullYear(), d.getMonth()),
      startDay: getFirstDayOfMonth(d.getFullYear(), d.getMonth())
    };
  });

  const handleDateClick = (dateStr: string) => {
    if (dateStr < formatDateKey(today.getFullYear(), today.getMonth(), today.getDate())) return;

    if (selectionStep === 'start') {
      setLocalStartDate(dateStr);
      setLocalEndDate('');
      setSelectionStep('end');
    } else {
      if (dateStr < localStartDate) {
        setLocalStartDate(dateStr);
        setLocalEndDate('');
      } else {
        setLocalEndDate(dateStr);
        setSelectionStep('start');
      }
    }
  };

  const calculateDays = () => {
    if (!localStartDate || !localEndDate) return 0;
    const start = new Date(localStartDate);
    const end = new Date(localEndDate);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  const getDayClasses = (dateStr: string) => {
    const isStart = dateStr === localStartDate;
    const isEnd = dateStr === localEndDate;
    const isRange = localStartDate && localEndDate && dateStr > localStartDate && dateStr < localEndDate;
    const isPast = dateStr < formatDateKey(today.getFullYear(), today.getMonth(), today.getDate());

    let base = "h-14 flex flex-col items-center justify-center text-sm font-medium relative rounded-md ";
    
    if (isPast) return base + "text-gray-300 cursor-not-allowed";
    if (isStart || isEnd) return base + "bg-brand-600 text-white z-10 shadow-md";
    if (isRange) return base + "bg-brand-50 text-brand-900";
    return base + "text-gray-900 hover:bg-gray-100 cursor-pointer";
  };

  const renderLabel = (dateStr: string) => {
    if (dateStr === localStartDate) return <span className="text-[10px] leading-none mt-1">取车</span>;
    if (dateStr === localEndDate) return <span className="text-[10px] leading-none mt-1">还车</span>;
    if (dateStr === formatDateKey(today.getFullYear(), today.getMonth(), today.getDate())) return <span className="text-[10px] text-brand-600 leading-none mt-1">今天</span>;
    return null;
  };
  
  const formatDisplayDate = (dateStr: string) => {
    if (!dateStr) return '';
    const d = new Date(dateStr);
    return `${String(d.getMonth() + 1).padStart(2, '0')}月${String(d.getDate()).padStart(2, '0')}日`;
  };

  return (
    <div className="fixed inset-0 z-[60] bg-white flex flex-col animate-in slide-in-from-right duration-300">
        
        {/* Page Header */}
        <div className="flex items-center gap-3 p-3 border-b border-gray-100 bg-white z-20 shrink-0">
           <button onClick={onClose} className="p-2 -ml-2 text-gray-800 rounded-full active:bg-gray-100">
             <ChevronLeft size={24}/>
           </button>
           <h3 className="font-bold text-lg text-gray-900 flex-1 text-center pr-8">选择日期</h3>
        </div>

        {/* Calendar Content Area */}
        <div className="flex-1 overflow-y-auto relative bg-white">
            <div className="pb-4">
              <div className="grid grid-cols-7 text-center py-2 bg-gray-50 text-xs text-gray-500 font-medium border-b border-gray-100 sticky top-0 z-10">
                {['日', '一', '二', '三', '四', '五', '六'].map(d => <div key={d}>{d}</div>)}
              </div>
              <div className="p-4 space-y-6">
                {monthsToRender.map((m, idx) => (
                  <div key={idx}>
                    <h4 className="font-bold text-gray-900 mb-4 px-2 text-sm">{m.year}年{m.month + 1}月</h4>
                    <div className="grid grid-cols-7 gap-y-2 gap-x-1">
                      {Array.from({ length: m.startDay }).map((_, i) => <div key={`empty-${i}`} />)}
                      {Array.from({ length: m.days }).map((_, i) => {
                        const day = i + 1;
                        const dateStr = formatDateKey(m.year, m.month, day);
                        return (
                          <div key={dateStr} onClick={() => handleDateClick(dateStr)} className={getDayClasses(dateStr)}>
                            <span className={dateStr === formatDateKey(today.getFullYear(), today.getMonth(), today.getDate()) && !localStartDate && !localEndDate ? "font-bold" : ""}>{day}</span>
                            {renderLabel(dateStr)}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
        </div>

        {/* Embedded Time Selection Section */}
        <div className="shrink-0 border-t border-gray-100 bg-white">
           <div className="flex justify-between items-center px-8 pt-4 pb-2">
              <TimeWheel 
                title="取车时间" 
                items={TIME_SLOTS} 
                value={pickupTime} 
                onChange={setPickupTime} 
              />
              <div className="h-[80px] w-px bg-gray-100 mx-4 self-center mt-6"></div>
              <TimeWheel 
                title="还车时间" 
                items={TIME_SLOTS} 
                value={returnTime} 
                onChange={setReturnTime} 
              />
           </div>
        </div>

        {/* Footer Summary & Action */}
        <div className="p-4 border-t border-gray-100 bg-white shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] shrink-0 z-30 pb-8 md:pb-4">
           <div className="flex items-center justify-between gap-4">
              <div className="flex flex-col text-sm text-gray-600">
                <div className="flex items-center gap-2">
                   <span className="text-gray-400 text-xs">取</span>
                   <span className="font-bold text-gray-900">{localStartDate ? `${formatDisplayDate(localStartDate)} ${pickupTime}` : '请选择日期'}</span>
                </div>
                <div className="flex items-center gap-2 mt-1">
                   <span className="text-gray-400 text-xs">还</span>
                   <span className="font-bold text-gray-900">{localEndDate ? `${formatDisplayDate(localEndDate)} ${returnTime}` : '请选择日期'}</span>
                </div>
              </div>
              
              <button 
                onClick={() => {
                  if(localStartDate && localEndDate) {
                    onConfirm(localStartDate, localEndDate, pickupTime, returnTime);
                  }
                }}
                disabled={!localStartDate || !localEndDate}
                className="bg-brand-600 disabled:bg-gray-300 text-white px-8 py-3 rounded-xl font-bold shadow-md shadow-brand-200 disabled:shadow-none transition-all active:scale-95 flex-1 max-w-[160px]"
              >
                确认
              </button>
           </div>
        </div>

    </div>
  );
};

// --- Main UserView ---
export const UserView: React.FC = () => {
  const [pickupCity, setPickupCity] = useState(CITIES[5]); // Default to Nanjing (index 5)
  const [pickupPoint, setPickupPoint] = useState(STATIONS[0].name);
  const [returnPoint, setReturnPoint] = useState(STATIONS[0].name);
  const [isDifferentReturn, setIsDifferentReturn] = useState(false);
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  
  // City Selector State
  const [citySelectorState, setCitySelectorState] = useState<{isOpen: boolean, type: 'pickup' | 'return'}>({ isOpen: false, type: 'pickup' });
  const [returnCity, setReturnCity] = useState(CITIES[5]);

  // Station Selector State
  const [stationSelectorState, setStationSelectorState] = useState<{isOpen: boolean, type: 'pickup' | 'return'}>({ isOpen: false, type: 'pickup' });

  // Date state initialization
  const today = new Date();
  const twoDaysLater = new Date(today);
  twoDaysLater.setDate(today.getDate() + 2);
  
  const formatDateValue = (date: Date) => date.toISOString().split('T')[0];
  const [startDateStr, setStartDateStr] = useState(formatDateValue(today));
  const [endDateStr, setEndDateStr] = useState(formatDateValue(twoDaysLater));
  const [pickupTimeStr, setPickupTimeStr] = useState("10:00");
  const [returnTimeStr, setReturnTimeStr] = useState("10:00");

  // Date Display Helpers
  const getDisplayDate = (dateStr: string) => {
    const d = new Date(dateStr);
    return `${d.getMonth() + 1}月${d.getDate()}日`;
  };

  const getWeekDay = (dateStr: string) => {
    const d = new Date(dateStr);
    const weeks = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
    return weeks[d.getDay()];
  };

  const calculateDays = () => {
    const start = new Date(startDateStr);
    const end = new Date(endDateStr);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); 
    return diffDays || 1;
  };

  const handleSearch = () => {
    console.log(`Searching for cars in ${pickupCity} from ${startDateStr} ${pickupTimeStr} to ${endDateStr} ${returnTimeStr}`);
  };

  const handleDateConfirm = (start: string, end: string, pTime: string, rTime: string) => {
    setStartDateStr(start);
    setEndDateStr(end);
    setPickupTimeStr(pTime);
    setReturnTimeStr(rTime);
    setIsCalendarOpen(false);
  };

  const handleCitySelect = (city: string) => {
    if (citySelectorState.type === 'pickup') {
      setPickupCity(city);
      if (!isDifferentReturn) {
        setReturnCity(city); // Sync if not different return
      }
    } else {
      setReturnCity(city);
    }
    setCitySelectorState({ ...citySelectorState, isOpen: false });
  };
  
  const handleSwapLocations = () => {
    const tempCity = pickupCity;
    const tempPoint = pickupPoint;
    setPickupCity(returnCity);
    setPickupPoint(returnPoint);
    setReturnCity(tempCity);
    setReturnPoint(tempPoint);
  };

  const handleStationSelect = (stationName: string) => {
    if (stationSelectorState.type === 'pickup') {
      setPickupPoint(stationName);
      if (!isDifferentReturn) {
        setReturnPoint(stationName); // Auto-sync if same location return
      }
    } else {
      setReturnPoint(stationName);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <DateSelector 
        isOpen={isCalendarOpen} 
        onClose={() => setIsCalendarOpen(false)}
        onConfirm={handleDateConfirm}
        initialStartDate={startDateStr}
        initialEndDate={endDateStr}
      />
      
      <CitySelector 
        isOpen={citySelectorState.isOpen}
        onClose={() => setCitySelectorState({ ...citySelectorState, isOpen: false })}
        onSelect={handleCitySelect}
        currentCity={citySelectorState.type === 'pickup' ? pickupCity : returnCity}
      />

      <StationSelector
        isOpen={stationSelectorState.isOpen}
        onClose={() => setStationSelectorState(prev => ({ ...prev, isOpen: false }))}
        onSelect={handleStationSelect}
        cityName={stationSelectorState.type === 'pickup' ? pickupCity : returnCity}
        type={stationSelectorState.type}
      />

      {/* Hero Section */}
      <div className="relative bg-brand-900 h-80 text-white overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-brand-900 to-transparent z-10"></div>
        <img 
          src="https://picsum.photos/1200/400?grayscale" 
          className="absolute inset-0 w-full h-full object-cover opacity-50" 
          alt="Inner Mongolia Road"
        />
        <div className="relative z-20 container mx-auto px-4 h-full flex flex-col pt-10 items-center text-center md:items-start md:text-left">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">探索壮美内蒙古</h1>
          <p className="text-xl text-brand-100 max-w-xl">
            租车行业协会认证商家，安全可靠。
          </p>
        </div>
      </div>

      {/* Search Card - Centered and Overlapping */}
      <div className="container mx-auto px-4 -mt-32 relative z-30 flex justify-center md:justify-start">
        <div className="bg-white rounded-2xl shadow-2xl p-5 w-full max-w-md border border-gray-100">
          
          {/* 1. Date Selection Row - Now triggers DateSelector */}
          <div 
            className="flex justify-between items-center border-b border-gray-100 pb-4 mb-4 cursor-pointer hover:bg-gray-50 -mx-2 px-2 rounded-lg transition-colors"
            onClick={() => setIsCalendarOpen(true)}
          >
            {/* Start Date */}
            <div className="flex flex-col relative pointer-events-none">
              <span className="text-2xl font-bold text-gray-900">{getDisplayDate(startDateStr)}</span>
              <div className="flex items-center text-xs text-gray-500 mt-1">
                <span>{getWeekDay(startDateStr)} {pickupTimeStr}</span>
              </div>
            </div>

            {/* Duration Indicator */}
            <div className="flex flex-col items-center">
              <span className="text-xs text-gray-400 mb-1">共{calculateDays()}天</span>
              <div className="w-12 h-px bg-gray-300"></div>
            </div>

            {/* End Date */}
            <div className="flex flex-col items-end relative pointer-events-none">
              <span className="text-2xl font-bold text-gray-900">{getDisplayDate(endDateStr)}</span>
              <div className="flex items-center text-xs text-gray-500 mt-1">
                <span>{getWeekDay(endDateStr)} {returnTimeStr}</span>
              </div>
            </div>
          </div>

          {/* 2. Location Selection Area */}
          <div className="mb-2 transition-all duration-300">
             {!isDifferentReturn ? (
               // Simple Layout for Same Return
               <div className="flex items-center gap-2">
                 <div className="flex-1">
                    <label className="text-xs text-gray-400 mb-1 block">取还城市</label>
                    <div 
                      className="flex items-center gap-1 cursor-pointer hover:bg-gray-50 rounded p-1 -ml-1 transition-colors"
                      onClick={() => setCitySelectorState({ isOpen: true, type: 'pickup' })}
                    >
                      <div className="text-lg font-bold text-gray-900 truncate">
                        {pickupCity}
                      </div>
                      <ChevronDown size={14} className="text-gray-300" />
                    </div>
                 </div>
                 <div className="flex-1 border-l border-gray-100 pl-4 w-1/2">
                    <label className="text-xs text-gray-400 mb-1 block">取还网点</label>
                    <div 
                      className="flex items-center gap-1 cursor-pointer"
                      onClick={() => setStationSelectorState({ isOpen: true, type: 'pickup' })}
                    >
                       <div className="text-lg font-bold text-gray-900 truncate pr-4 w-full">
                         {pickupPoint}
                       </div>
                       <ChevronDown size={14} className="text-gray-300 -ml-4 shrink-0" />
                    </div>
                 </div>
               </div>
             ) : (
               // Expanded Layout for Different Return
               <div className="flex flex-col gap-0 animate-in fade-in slide-in-from-top-2 duration-300">
                  {/* Pickup Row */}
                  <div className="flex items-center gap-2 pb-3">
                     <div className="flex-1">
                        <label className="text-xs text-gray-400 mb-1 block">取车城市</label>
                        <div 
                          className="flex items-center gap-1 cursor-pointer hover:bg-gray-50 rounded p-1 -ml-1 transition-colors"
                          onClick={() => setCitySelectorState({ isOpen: true, type: 'pickup' })}
                        >
                          <div className="text-lg font-bold text-gray-900 truncate">
                            {pickupCity}
                          </div>
                          <ChevronDown size={14} className="text-gray-300" />
                        </div>
                     </div>
                     <div className="flex-1 pl-4 w-1/2">
                        <label className="text-xs text-gray-400 mb-1 block">取车网点</label>
                        <div 
                          className="flex items-center gap-1 cursor-pointer"
                          onClick={() => setStationSelectorState({ isOpen: true, type: 'pickup' })}
                        >
                           <div className="text-lg font-bold text-gray-900 truncate pr-4 w-full">
                             {pickupPoint}
                           </div>
                           <ChevronDown size={14} className="text-gray-300 -ml-4 shrink-0" />
                        </div>
                     </div>
                  </div>

                  {/* Divider with Swap Icon */}
                  <div className="relative h-px bg-gray-100 my-1">
                     <div 
                        onClick={handleSwapLocations}
                        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-white border border-gray-100 p-1.5 rounded-full text-gray-400 hover:text-brand-600 cursor-pointer shadow-sm transition-colors z-10"
                     >
                        <ArrowUpDown size={14} />
                     </div>
                  </div>

                  {/* Return Row */}
                  <div className="flex items-center gap-2 pt-3">
                     <div className="flex-1">
                        <label className="text-xs text-gray-400 mb-1 block">还车城市</label>
                        <div 
                          className="flex items-center gap-1 cursor-pointer hover:bg-gray-50 rounded p-1 -ml-1 transition-colors"
                          onClick={() => setCitySelectorState({ isOpen: true, type: 'return' })}
                        >
                          <div className="text-lg font-bold text-gray-900 truncate">
                            {returnCity}
                          </div>
                          <ChevronDown size={14} className="text-gray-300" />
                        </div>
                     </div>
                     <div className="flex-1 pl-4 w-1/2">
                        <label className="text-xs text-gray-400 mb-1 block">还车网点</label>
                        <div 
                          className="flex items-center gap-1 cursor-pointer"
                          onClick={() => setStationSelectorState({ isOpen: true, type: 'return' })}
                        >
                           <div className="text-lg font-bold text-gray-900 truncate pr-4 w-full">
                             {returnPoint}
                           </div>
                           <ChevronDown size={14} className="text-gray-300 -ml-4 shrink-0" />
                        </div>
                     </div>
                  </div>
               </div>
             )}
          </div>

          {/* 3. Toggles (Radio Group Style) */}
          <div className="border-t border-gray-50 mt-4 pt-4 mb-4">
             <div className="flex flex-col sm:flex-row gap-4 sm:items-center">
                {/* Different Return Radio */}
                <div 
                  className="flex items-center gap-2 cursor-pointer group"
                  onClick={() => {
                    const newState = !isDifferentReturn;
                    setIsDifferentReturn(newState);
                    if (!newState) {
                       setReturnCity(pickupCity);
                    }
                  }}
                >
                   {isDifferentReturn ? (
                     <CheckCircle2 className="text-yellow-500 fill-yellow-50" size={20} />
                   ) : (
                     <Circle className="text-gray-300 group-hover:text-gray-400" size={20} />
                   )}
                   <span className={`text-sm ${isDifferentReturn ? 'text-gray-900 font-medium' : 'text-gray-600'}`}>
                      异地还车 <span className="text-gray-400 font-normal ml-1 text-xs">· 全国任意网点可还</span>
                   </span>
                </div>
             </div>
          </div>

          {/* 4. Promo Banner */}
          {isDifferentReturn && (
             <div className="bg-orange-50 rounded-lg p-2 mb-4 flex items-center gap-2 text-xs text-orange-700 animate-in fade-in slide-in-from-top-1">
                <span className="font-bold bg-orange-100 px-1 rounded">异地特惠</span>
                <span>{pickupCity}出发异地还车费，限时特惠 0 元起</span>
             </div>
          )}

          {/* 5. Main Action Button */}
          <button 
            onClick={handleSearch}
            className="w-full bg-brand-600 hover:bg-brand-700 text-white text-lg font-bold py-3.5 rounded-xl shadow-lg shadow-brand-200 transition-all active:scale-[0.98] mb-4"
          >
            立即选车
          </button>

          {/* 6. Footer Trust Strip */}
          <div className="flex items-center justify-between text-gray-500 pt-2 border-t border-gray-50 cursor-pointer hover:text-gray-700">
            <div className="flex items-center gap-1.5">
               <ShieldCheck size={16} className="text-green-500" fill="currentColor" fillOpacity={0.2} />
               <span className="text-xs font-medium">信用分 | 650分以上有机会免押租车</span>
            </div>
            <ChevronRight size={14} />
          </div>

        </div>
      </div>
    </div>
  );
};
