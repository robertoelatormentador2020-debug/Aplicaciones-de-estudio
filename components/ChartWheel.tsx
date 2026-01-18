
import React from 'react';
import { ZODIAC_SIGNS, SEVEN_RAYS } from '../constants';
import { PlanetPosition } from '../types';

interface ChartWheelProps {
  planets: PlanetPosition[];
  isMaster?: boolean;
}

const ChartWheel: React.FC<ChartWheelProps> = ({ planets = [], isMaster }) => {
  const size = 600;
  const center = size / 2;
  const radius = center - 40;
  const innerRadius = radius - 60;

  return (
    <div className={`relative w-full max-w-[600px] mx-auto aspect-square ${isMaster ? 'scale-105 transition-transform duration-1000' : ''}`}>
      {isMaster && (
        <div className="absolute inset-0 bg-yellow-500/5 rounded-full blur-[100px] animate-pulse"></div>
      )}
      
      <svg viewBox={`0 0 ${size} ${size}`} className="w-full h-full drop-shadow-2xl relative z-10">
        {/* Geometric Ray Tensions (Master Chart Only) */}
        {isMaster && (planets || []).slice(0, 6).map((p1, i) => {
          const rayIndex = (p1.rayAssignment || 1) - 1;
          const ray = SEVEN_RAYS[rayIndex] || SEVEN_RAYS[0];
          return (planets || []).slice(i + 1, i + 3).map((p2, j) => {
            const angle1 = (p1.degree - 90) * (Math.PI / 180);
            const angle2 = (p2.degree - 90) * (Math.PI / 180);
            const x1 = center + (innerRadius - 30) * Math.cos(angle1);
            const y1 = center + (innerRadius - 30) * Math.sin(angle1);
            const x2 = center + (innerRadius - 30) * Math.cos(angle2);
            const y2 = center + (innerRadius - 30) * Math.sin(angle2);
            
            return (
              <line 
                key={`${i}-${j}`} 
                x1={x1} y1={y1} x2={x2} y2={y2} 
                stroke={ray.color} 
                strokeWidth="0.5" 
                strokeDasharray="4 2"
                opacity="0.3" 
              />
            );
          });
        })}

        {/* Outer Ring */}
        <circle cx={center} cy={center} r={radius} fill="transparent" stroke={isMaster ? "#fbbf24" : "#334155"} strokeWidth={isMaster ? "3" : "2"} />
        
        {/* Zodiac Segments */}
        {ZODIAC_SIGNS.map((sign, i) => {
          const angle = (i * 30) - 90;
          const x1 = center + radius * Math.cos((angle * Math.PI) / 180);
          const y1 = center + radius * Math.sin((angle * Math.PI) / 180);
          const textAngle = angle + 15;
          const tx = center + (radius - 30) * Math.cos((textAngle * Math.PI) / 180);
          const ty = center + (radius - 30) * Math.sin((textAngle * Math.PI) / 180);

          return (
            <g key={sign}>
              <line x1={center} y1={center} x2={x1} y2={y1} stroke={isMaster ? "rgba(251, 191, 36, 0.1)" : "#1e293b"} strokeWidth="1" />
              <text 
                x={tx} 
                y={ty} 
                fill={isMaster ? "#fbbf24" : "#94a3b8"} 
                fontSize="10" 
                className="font-cinzel tracking-tighter"
                textAnchor="middle" 
                alignmentBaseline="middle"
                transform={`rotate(${textAngle + 90}, ${tx}, ${ty})`}
              >
                {sign.substring(0, 3).toUpperCase()}
              </text>
            </g>
          );
        })}

        {/* Inner Ring */}
        <circle cx={center} cy={center} r={innerRadius} fill="rgba(15, 23, 42, 0.6)" stroke={isMaster ? "#fbbf24" : "#475569"} strokeWidth="1" />

        {/* Planet Positions */}
        {(planets || []).map((p, i) => {
          const angle = (p.degree - 90) * (Math.PI / 180);
          const px = center + (innerRadius - 30) * Math.cos(angle);
          const py = center + (innerRadius - 30) * Math.sin(angle);
          const rayIndex = (p.rayAssignment || 1) - 1;
          const ray = SEVEN_RAYS[rayIndex] || SEVEN_RAYS[0];
          
          return (
            <g key={i} className="cursor-pointer group">
              <circle 
                cx={px} cy={py} 
                r={isMaster ? "20" : "18"} 
                fill={isMaster ? ray.color : (p.isEsoteric ? "#8b5cf6" : "#1e293b")} 
                className="transition-all duration-300 group-hover:scale-125 shadow-xl" 
                opacity={isMaster ? "0.8" : "1"}
              />
              <text 
                x={px} 
                y={py} 
                fill="white" 
                fontSize={isMaster ? "18" : "16"} 
                textAnchor="middle" 
                alignmentBaseline="middle"
                className="drop-shadow-md"
              >
                {p.symbol}
              </text>
              <title>{p.name} - Ray {p.rayAssignment}</title>
            </g>
          );
        })}

        {/* Central Monad Symbol */}
        <circle cx={center} cy={center} r="40" fill="url(#monadGradient)" className="animate-orbit opacity-40" />
        <circle cx={center} cy={center} r="6" fill="#fbbf24" />
        <text x={center} y={center + 55} fill="#fbbf24" fontSize="12" textAnchor="middle" className="font-cinzel tracking-[0.4em]">ONE LIFE</text>
        
        <defs>
          <radialGradient id="monadGradient">
            <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.8" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>
        </defs>
      </svg>
    </div>
  );
};

export default ChartWheel;
