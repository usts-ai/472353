import React from 'react';
import { motion } from 'framer-motion';

interface ChartProps {
  data: { label: string; value: number; color?: string }[];
  type?: 'bar' | 'line' | 'pie';
  title?: string;
  delay?: number;
}

const Chart: React.FC<ChartProps> = ({ data, type = 'bar', title, delay = 0 }) => {
  const maxValue = Math.max(...data.map((d) => d.value));

  if (type === 'bar') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay }}
        className="bg-white rounded-xl shadow-lg p-6 border border-gray-100"
      >
        {title && <h3 className="text-lg font-bold text-[#002D62] mb-6">{title}</h3>}
        <div className="space-y-4">
          {data.map((item, index) => (
            <div key={item.label} className="flex items-center space-x-4">
              <div className="w-24 text-sm text-gray-600 font-medium">{item.label}</div>
              <div className="flex-1 relative h-8 bg-gray-100 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${(item.value / maxValue) * 100}%` }}
                  transition={{ duration: 1, delay: delay + index * 0.1 }}
                  className={`h-full rounded-full ${item.color || 'bg-gradient-to-r from-[#00AEEF] to-[#002D62]'}`}
                />
              </div>
              <div className="w-16 text-right text-sm font-semibold text-[#002D62]">
                {item.value}%
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    );
  }

  if (type === 'line') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay }}
        className="bg-white rounded-xl shadow-lg p-6 border border-gray-100"
      >
        {title && <h3 className="text-lg font-bold text-[#002D62] mb-6">{title}</h3>}
        <div className="h-64 relative">
          <svg className="w-full h-full" viewBox="0 0 400 200" preserveAspectRatio="none">
            <motion.polyline
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.5, delay }}
              fill="none"
              stroke="url(#gradient)"
              strokeWidth="3"
              points={data
                .map(
                  (item, index) =>
                    `${(index / (data.length - 1)) * 400},${200 - (item.value / maxValue) * 180}`
                )
                .join(' ')}
            />
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#00AEEF" />
                <stop offset="100%" stopColor="#002D62" />
              </linearGradient>
            </defs>
          </svg>
        </div>
        <div className="flex justify-between mt-4 text-xs text-gray-600">
          {data.map((item) => (
            <span key={item.label}>{item.label}</span>
          ))}
        </div>
      </motion.div>
    );
  }

  return null;
};

export default Chart;
