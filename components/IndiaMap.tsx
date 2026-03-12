import React, { useState } from 'react';
import { INDIAN_STATES } from '../constants';

interface IndiaMapProps {
  onStateSelect: (stateName: string) => void;
  hoveredState: string | null;
  setHoveredState: (state: string | null) => void;
}

const IndiaMap: React.FC<IndiaMapProps> = ({ onStateSelect, hoveredState, setHoveredState }) => {
  return (
    <div className="relative w-full max-w-2xl mx-auto aspect-[5/4] p-4">
      <svg viewBox="0 0 500 400" className="w-full h-full drop-shadow-2xl filter">
        {/* Rough Polygon for India's shape to give context to dots */}
        <path
          d="M 220 50 L 260 80 L 320 120 L 380 130 L 400 160 L 380 200 L 330 220 L 300 250 L 280 300 L 250 350 L 210 380 L 180 340 L 160 280 L 150 220 L 180 180 L 200 120 Z"
          fill="rgba(255, 255, 255, 0.03)"
          stroke="rgba(255, 255, 255, 0.1)"
          strokeWidth="2"
          className="pointer-events-none"
        />

        {Object.entries(INDIAN_STATES).map(([state, data]) => {
          const isHovered = hoveredState === state;
          let colorClass = '#10b981'; // Green
          if (data.aqi > 200) colorClass = '#ef4444'; // Red
          else if (data.aqi > 150) colorClass = '#f59e0b'; // Orange
          else if (data.aqi > 100) colorClass = '#fbbf24'; // Yellow

          return (
            <g key={state} onClick={() => onStateSelect(state)} className="cursor-pointer group">
              {/* Ripple Effect for high AQI */}
              {data.aqi > 200 && (
                <circle
                  cx={data.coords.x}
                  cy={data.coords.y}
                  r="15"
                  fill={colorClass}
                  className="animate-ping opacity-20"
                />
              )}
              
              <circle
                cx={data.coords.x}
                cy={data.coords.y}
                r={isHovered ? 12 : 6}
                fill={colorClass}
                className={`transition-all duration-300 ease-out ${isHovered ? 'stroke-white stroke-2' : ''}`}
                onMouseEnter={() => setHoveredState(state)}
                onMouseLeave={() => setHoveredState(null)}
              />
            </g>
          );
        })}

        {/* Tooltip Overlay within SVG */}
        {hoveredState && (
          <g className="pointer-events-none transition-opacity duration-300">
            <rect
              x={INDIAN_STATES[hoveredState].coords.x - 70}
              y={INDIAN_STATES[hoveredState].coords.y - 60}
              width={140}
              height={50}
              rx={8}
              fill="rgba(15, 23, 42, 0.95)"
              stroke="#3b82f6"
              strokeWidth={1}
            />
            <text
              x={INDIAN_STATES[hoveredState].coords.x}
              y={INDIAN_STATES[hoveredState].coords.y - 40}
              textAnchor="middle"
              fill="white"
              fontSize="12"
              fontWeight="bold"
            >
              {hoveredState}
            </text>
            <text
              x={INDIAN_STATES[hoveredState].coords.x}
              y={INDIAN_STATES[hoveredState].coords.y - 22}
              textAnchor="middle"
              fill={INDIAN_STATES[hoveredState].aqi > 150 ? '#ef4444' : '#10b981'}
              fontSize="10"
            >
              AQI: {INDIAN_STATES[hoveredState].aqi}
            </text>
          </g>
        )}
      </svg>
      
      <div className="absolute bottom-4 left-4 glass-panel p-3 rounded-xl text-xs space-y-2">
        <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-emerald-500"></div> Good (0-100)</div>
        <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-amber-400"></div> Moderate (101-150)</div>
        <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-orange-500"></div> Unhealthy (151-200)</div>
        <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-red-500"></div> Severe (200+)</div>
      </div>
    </div>
  );
};

export default IndiaMap;