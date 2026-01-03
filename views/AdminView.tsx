import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import { Users, Building, AlertTriangle, Map, BarChart2 } from 'lucide-react';

export const AdminView: React.FC = () => {
  const d3Container = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (d3Container.current) {
      const svg = d3.select(d3Container.current);
      svg.selectAll("*").remove();

      const width = 800;
      const height = 400;
      
      // Mock data for vehicle distribution
      const nodes = [
        { id: "呼和浩特", group: 1, radius: 40, x: 300, y: 200, count: 450 },
        { id: "包头", group: 1, radius: 30, x: 200, y: 250, count: 210 },
        { id: "鄂尔多斯", group: 1, radius: 25, x: 250, y: 320, count: 180 },
        { id: "赤峰", group: 2, radius: 20, x: 500, y: 150, count: 120 },
        { id: "呼伦贝尔", group: 3, radius: 35, x: 600, y: 100, count: 300 },
      ];

      const links = [
        { source: "呼和浩特", target: "包头", value: 50 }, // Inter-city flow
        { source: "呼和浩特", target: "鄂尔多斯", value: 30 },
        { source: "包头", target: "鄂尔多斯", value: 20 },
        { source: "呼和浩特", target: "赤峰", value: 10 },
      ];

      // Draw Lines (Inter-city flow)
      svg.append("g")
        .attr("stroke", "#9ca3af")
        .attr("stroke-opacity", 0.6)
        .selectAll("line")
        .data(links)
        .join("line")
        .attr("x1", d => nodes.find(n => n.id === d.source)?.x || 0)
        .attr("y1", d => nodes.find(n => n.id === d.source)?.y || 0)
        .attr("x2", d => nodes.find(n => n.id === d.target)?.x || 0)
        .attr("y2", d => nodes.find(n => n.id === d.target)?.y || 0)
        .attr("stroke-width", d => Math.sqrt(d.value));

      // Draw Circles (Cities)
      const node = svg.append("g")
        .attr("stroke", "#fff")
        .attr("stroke-width", 1.5)
        .selectAll("circle")
        .data(nodes)
        .join("circle")
        .attr("cx", d => d.x)
        .attr("cy", d => d.y)
        .attr("r", d => d.radius)
        .attr("fill", d => d.group === 1 ? "#0ea5e9" : d.group === 2 ? "#f59e0b" : "#10b981")
        .attr("opacity", 0.8);

      // Add Labels
      svg.append("g")
        .selectAll("text")
        .data(nodes)
        .join("text")
        .attr("x", d => d.x)
        .attr("y", d => d.y)
        .attr("dy", 4)
        .attr("text-anchor", "middle")
        .text(d => d.id)
        .attr("fill", "white")
        .attr("font-size", "10px")
        .attr("font-weight", "bold")
        .style("pointer-events", "none");

       // Add Count Labels
       svg.append("g")
        .selectAll("text")
        .data(nodes)
        .join("text")
        .attr("x", d => d.x)
        .attr("y", d => d.y + d.radius + 15)
        .attr("text-anchor", "middle")
        .text(d => `${d.count} 辆`)
        .attr("fill", "#4b5563")
        .attr("font-size", "11px");
    }
  }, []);

  return (
    <div className="min-h-screen bg-slate-100 p-8">
      <header className="flex justify-between items-center mb-8 bg-white p-6 rounded-xl shadow-sm">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">协会监管指挥中心</h1>
          <p className="text-gray-500 text-sm">内蒙古租车行业协会</p>
        </div>
        <div className="flex gap-4 text-sm text-gray-600">
           <span className="flex items-center gap-2"><div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div> 系统运行正常</span>
           <span>上次同步: 刚刚</span>
        </div>
      </header>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-blue-500">
          <div className="flex justify-between items-center mb-2">
            <h3 className="text-gray-500 font-medium">入驻商户</h3>
            <Building size={20} className="text-blue-500" />
          </div>
          <p className="text-2xl font-bold">128</p>
          <p className="text-xs text-gray-400">已通过协会资质认证</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-indigo-500">
          <div className="flex justify-between items-center mb-2">
            <h3 className="text-gray-500 font-medium">活跃用户</h3>
            <Users size={20} className="text-indigo-500" />
          </div>
          <p className="text-2xl font-bold">45,201</p>
          <p className="text-xs text-green-600">↑ 5.2% 本周</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-green-500">
          <div className="flex justify-between items-center mb-2">
            <h3 className="text-gray-500 font-medium">全区车辆总数</h3>
            <BarChart2 size={20} className="text-green-500" />
          </div>
          <p className="text-2xl font-bold">1,250</p>
          <p className="text-xs text-gray-400">覆盖 12 个盟市</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-red-500">
          <div className="flex justify-between items-center mb-2">
            <h3 className="text-gray-500 font-medium">异常预警</h3>
            <AlertTriangle size={20} className="text-red-500" />
          </div>
          <p className="text-2xl font-bold text-red-600">3</p>
          <p className="text-xs text-gray-400">检测到 GPS 数据异常</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* D3 Map Visualization */}
        <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
              <Map size={18} /> 区域车辆分布与流向
            </h3>
            <div className="flex gap-3 text-xs">
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-blue-500"></span> 中部区</span>
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-orange-500"></span> 东部区</span>
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-500"></span> 北部区</span>
            </div>
          </div>
          <div className="w-full bg-slate-50 rounded-lg overflow-hidden flex items-center justify-center border border-gray-100">
            <svg 
              ref={d3Container} 
              width="100%" 
              height="400" 
              viewBox="0 0 800 400" 
              preserveAspectRatio="xMidYMid meet"
              className="max-w-full"
            ></svg>
          </div>
        </div>

        {/* Recent Alerts List */}
        <div className="bg-white p-6 rounded-xl shadow-sm">
           <h3 className="text-lg font-bold text-gray-900 mb-4">紧急处置</h3>
           <div className="space-y-4">
             <div className="p-3 bg-red-50 border border-red-100 rounded-lg">
                <div className="flex items-center gap-2 text-red-700 font-medium text-sm mb-1">
                  <AlertTriangle size={14} /> GPS 离线: 蒙A·88888
                </div>
                <p className="text-xs text-red-600">车辆离线超过 4 小时。最后位置：呼和浩特郊区。</p>
             </div>
             <div className="p-3 bg-orange-50 border border-orange-100 rounded-lg">
                <div className="flex items-center gap-2 text-orange-700 font-medium text-sm mb-1">
                  <Building size={14} /> 商户资质审核
                </div>
                <p className="text-xs text-orange-600">"大漠王者租车" 提交了新的营业执照，待审核。</p>
             </div>
             <div className="p-3 bg-blue-50 border border-blue-100 rounded-lg">
                <div className="flex items-center gap-2 text-blue-700 font-medium text-sm mb-1">
                  <Map size={14} /> 异地结算待处理
                </div>
                <p className="text-xs text-blue-600">草原骑士租车 与 鄂尔多斯通达 之间的车辆调度费用。</p>
             </div>
           </div>
        </div>
      </div>
    </div>
  );
};