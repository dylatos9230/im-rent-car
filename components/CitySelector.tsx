import React, { useState } from 'react';
import { Search, ChevronLeft, MapPin } from 'lucide-react';

// Data for the selector
const HOT_CITIES = ['北京', '上海', '广州', '深圳', '成都', '杭州', '哈尔滨', '长春', '沈阳', '天津', '青岛', '郑州', '西安', '重庆', '武汉', '南京', '长沙', '厦门', '昆明', '三亚', '西宁', '兰州', '乌鲁木齐', '银川'];

const CITY_DATA: Record<string, string[]> = {
  A: ['阿尔山', '阿克苏', '阿拉善盟', '阿勒泰', '安康'],
  B: ['北京', '包头', '巴彦淖尔', '保定', '北海'],
  C: ['成都', '赤峰', '长春', '长沙', '重庆', '常州'],
  D: ['大连', '大同', '敦煌', '东莞', '达州'],
  E: ['鄂尔多斯', '额济纳旗', '恩施'],
  F: ['佛山', '福州', '抚顺', '阜阳'],
  G: ['广州', '贵阳', '桂林', '赣州'],
  H: ['哈尔滨', '杭州', '呼和浩特', '呼伦贝尔', '海口', '合肥'],
  J: ['济南', '景德镇', '九江', '嘉兴'],
  K: ['昆明', '喀什', '开封'],
  L: ['兰州', '拉萨', '丽江', '洛阳'],
  M: ['满洲里', '绵阳', '牡丹江'],
  N: ['南京', '南宁', '宁波', '南昌'],
  Q: ['青岛', '秦皇岛', '泉州', '齐齐哈尔'],
  S: ['上海', '深圳', '沈阳', '石家庄', '苏州', '三亚'],
  T: ['天津', '太原', '台州', '唐山'],
  W: ['武汉', '乌鲁木齐', '无锡', '温州'],
  X: ['西安', '厦门', '西宁', '徐州', '锡林浩特'],
  Y: ['银川', '延安', '扬州', '烟台'],
  Z: ['郑州', '珠海', '张家界', '中山']
};

const INDEX_LIST = Object.keys(CITY_DATA).sort();

interface CitySelectorProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (city: string) => void;
  currentCity?: string;
}

export const CitySelector: React.FC<CitySelectorProps> = ({ isOpen, onClose, onSelect }) => {
  const [searchTerm, setSearchTerm] = useState('');

  if (!isOpen) return null;

  const scrollToSection = (letter: string) => {
    const element = document.getElementById(`city-section-${letter}`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const filteredCities = searchTerm 
    ? Object.entries(CITY_DATA).flatMap(([_, cities]) => cities).filter(c => c.includes(searchTerm))
    : [];

  return (
    <div className="fixed inset-0 z-[60] bg-white flex flex-col animate-in slide-in-from-right duration-300">
      {/* Header */}
      <div className="flex items-center gap-3 p-3 border-b border-gray-100 bg-white">
         <button onClick={onClose} className="p-1 -ml-1">
            <ChevronLeft size={24} className="text-gray-800" />
         </button>
         <div className="flex-1 bg-gray-100 rounded-full flex items-center px-3 py-2">
            <Search size={16} className="text-gray-400 mr-2" />
            <input 
              type="text" 
              placeholder="北京/beijing/bj" 
              className="bg-transparent border-none outline-none text-sm w-full placeholder-gray-400"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              autoFocus
            />
         </div>
      </div>

      <div className="flex-1 relative flex overflow-hidden">
        {/* Main List */}
        <div className="flex-1 overflow-y-auto no-scrollbar pb-10">
           {searchTerm ? (
             <div className="p-4">
               {filteredCities.map(city => (
                 <div key={city} onClick={() => onSelect(city)} className="py-3 border-b border-gray-100 text-gray-800 text-sm cursor-pointer">
                   {city}
                 </div>
               ))}
               {filteredCities.length === 0 && <div className="text-gray-400 text-center mt-10">未找到相关城市</div>}
             </div>
           ) : (
             <>
               {/* Recent & Hot */}
               <div className="p-4">
                  <div className="text-xs text-gray-400 mb-2">最近选择</div>
                  <div className="flex gap-3 mb-6">
                     <button onClick={() => onSelect('南京')} className="flex items-center gap-1 bg-white border border-gray-200 rounded-md px-4 py-1.5 text-sm text-gray-800 shadow-sm">
                       <MapPin size={12} className="text-yellow-500" /> 南京
                     </button>
                     <button onClick={() => onSelect('阿拉善盟')} className="bg-gray-50 border border-transparent rounded-md px-4 py-1.5 text-sm text-gray-800">
                       阿拉善盟
                     </button>
                  </div>

                  <div className="flex items-center gap-1 text-xs text-gray-400 mb-3">
                     <span className="text-orange-500">🔥</span> 热门城市
                  </div>
                  <div className="grid grid-cols-4 gap-3">
                     {HOT_CITIES.map(city => (
                       <button 
                         key={city}
                         onClick={() => onSelect(city)}
                         className="bg-gray-50 hover:bg-gray-100 rounded py-2 text-sm text-gray-700 text-center transition-colors truncate px-1"
                       >
                         {city}
                       </button>
                     ))}
                  </div>
               </div>

               {/* Alphabet Lists */}
               <div>
                  {INDEX_LIST.map(letter => (
                    <div key={letter} id={`city-section-${letter}`}>
                       <div className="bg-gray-50 px-4 py-1 text-xs text-gray-500 font-bold sticky top-0">{letter}</div>
                       <div className="bg-white px-4">
                          {CITY_DATA[letter].map((city, idx) => (
                            <div 
                              key={city} 
                              onClick={() => onSelect(city)}
                              className={`py-3.5 text-sm text-gray-800 cursor-pointer ${idx !== CITY_DATA[letter].length - 1 ? 'border-b border-gray-50' : ''}`}
                            >
                               {city}
                            </div>
                          ))}
                       </div>
                    </div>
                  ))}
               </div>
             </>
           )}
        </div>

        {/* Sidebar Index */}
        {!searchTerm && (
          <div className="w-8 flex flex-col items-center justify-center py-4 bg-transparent absolute right-0 top-0 bottom-0 z-10 select-none">
             <div className="text-[10px] text-gray-500 font-bold mb-1">历史</div>
             <div className="text-[10px] text-gray-500 font-bold mb-2">热门</div>
             {INDEX_LIST.map(letter => (
               <button 
                 key={letter}
                 onClick={() => scrollToSection(letter)}
                 className="text-[10px] text-gray-500 font-medium py-0.5 w-full text-center hover:text-brand-600 active:text-brand-600"
               >
                 {letter}
               </button>
             ))}
          </div>
        )}
      </div>
    </div>
  );
};