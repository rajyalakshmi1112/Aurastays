import { useState } from 'react';
import { Utensils, Calendar } from 'lucide-react';
import { REVENUE_TREND_DATA, OUTLET_PERFORMANCE } from '../data/mockData';

export const ChartsSection: React.FC = () => {
  const [hoveredDay, setHoveredDay] = useState<number | null>(6);
  const maxRevenue = Math.max(...REVENUE_TREND_DATA.map((d) => d.revenue));

  const activePoint = hoveredDay !== null ? REVENUE_TREND_DATA[hoveredDay] : REVENUE_TREND_DATA[6];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* 7-Day Revenue & Occupancy Trend */}
      <div className="lg:col-span-2 bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xs flex flex-col justify-between">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white tracking-tight">
                7-Day Revenue & Occupancy Trend
              </h3>
              <span className="text-[11px] font-semibold text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/70 px-2 py-0.5 rounded-full border border-blue-200 dark:border-blue-800">
                +9.5% WoW
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Daily revenue roll-up compared against hotel occupancy percentage
            </p>
          </div>

          <div className="flex items-center gap-3 text-xs">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm bg-blue-600"></span>
              <span className="text-slate-600 dark:text-slate-300 font-medium">Revenue</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-indigo-500"></span>
              <span className="text-slate-600 dark:text-slate-300 font-medium">Occupancy</span>
            </div>
          </div>
        </div>

        {/* Selected Data Highlight Banner */}
        <div className="bg-slate-50 dark:bg-slate-800/60 p-3 rounded-xl border border-slate-200/80 dark:border-slate-800 flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-slate-400" />
            <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">{activePoint.day}</span>
          </div>
          <div className="flex items-center gap-4 text-xs font-semibold">
            <span className="text-slate-800 dark:text-white">
              Revenue: <span className="text-blue-600 dark:text-blue-400 font-bold">${activePoint.revenue.toLocaleString()}</span>
            </span>
            <span className="text-slate-800 dark:text-white">
              Occupancy: <span className="text-indigo-600 dark:text-indigo-400 font-bold">{activePoint.occupancy}%</span>
            </span>
          </div>
        </div>

        {/* Interactive Bar Chart */}
        <div className="h-52 w-full flex items-end gap-3 sm:gap-6 pt-6 px-2">
          {REVENUE_TREND_DATA.map((item, index) => {
            const heightPercent = Math.round((item.revenue / maxRevenue) * 100);
            const isSelected = hoveredDay === index;

            return (
              <div
                key={item.day}
                className="flex-1 flex flex-col items-center h-full justify-end group cursor-pointer"
                onMouseEnter={() => setHoveredDay(index)}
              >
                {/* Bar */}
                <div className="w-full relative flex items-end justify-center">
                  <div
                    style={{ height: `${heightPercent}%` }}
                    className={`w-full max-w-[42px] rounded-t-lg transition-all duration-300 relative ${
                      isSelected
                        ? 'bg-gradient-to-t from-blue-600 to-indigo-500 shadow-md ring-2 ring-blue-500/30'
                        : 'bg-blue-100 dark:bg-blue-950/50 hover:bg-blue-200 dark:hover:bg-blue-900/50'
                    }`}
                  >
                    {/* Occupancy Indicator Dot */}
                    <div
                      style={{ bottom: `${item.occupancy}%` }}
                      className="absolute left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-indigo-500 ring-2 ring-white dark:ring-slate-900 shadow-xs"
                      title={`Occupancy: ${item.occupancy}%`}
                    />
                  </div>
                </div>

                {/* X-axis Label */}
                <span
                  className={`mt-2 text-[11px] font-medium transition-colors ${
                    isSelected ? 'text-blue-600 dark:text-blue-400 font-bold' : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {item.day.split(' ')[0]}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Outlet F&B Performance */}
      <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xs flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-1">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
              <Utensils className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              Outlet Performance Today
            </h3>
            <span className="text-xs font-semibold text-blue-800 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/70 border border-blue-200 dark:border-blue-800 px-2 py-0.5 rounded-full">
              4 Outlets
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
            Real-time gross food & beverage sales across hotel outlets
          </p>

          <div className="space-y-3.5">
            {OUTLET_PERFORMANCE.map((outlet) => {
              const totalRevenue = OUTLET_PERFORMANCE.reduce((acc, curr) => acc + curr.revenue, 0);
              const percentage = Math.round((outlet.revenue / totalRevenue) * 100);

              return (
                <div key={outlet.name} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-700 dark:text-slate-200 truncate max-w-[180px]">
                      {outlet.name}
                    </span>
                    <span className="font-bold text-slate-900 dark:text-white">
                      ₹{outlet.revenue.toLocaleString()}
                    </span>
                  </div>

                  <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-1.5 overflow-hidden">
                    <div
                      style={{ width: `${percentage}%` }}
                      className="bg-gradient-to-r from-blue-600 to-indigo-500 h-1.5 rounded-full transition-all duration-300"
                    />
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                    <span>{outlet.orders} orders fulfilled</span>
                    <span className="font-medium text-blue-600 dark:text-blue-400">{outlet.growth}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="pt-4 border-t border-slate-200/90 dark:border-slate-800 mt-4 flex items-center justify-between text-xs">
          <span className="text-slate-500 dark:text-slate-400 font-medium">Total F&B Revenue</span>
          <span className="text-sm font-bold text-slate-900 dark:text-white">
            ${OUTLET_PERFORMANCE.reduce((a, b) => a + b.revenue, 0).toLocaleString()}
          </span>
        </div>
      </div>
    </div>
  );
};
