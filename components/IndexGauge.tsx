
import React from 'react';

interface IndexGaugeProps {
  name: string;
  value: number;
  interpretation: 'Baixo' | 'Moderado' | 'Alto';
  description: string;
}

const IndexGauge: React.FC<IndexGaugeProps> = ({ name, value, interpretation, description }) => {
  const rotation = (value / 100) * 180 - 90;

  const levelColor = {
    'Baixo': 'bg-green-500',
    'Moderado': 'bg-yellow-500',
    'Alto': 'bg-red-500',
  };
  
  const levelTextColor = {
    'Baixo': 'text-green-400',
    'Moderado': 'text-yellow-400',
    'Alto': 'text-red-400',
  };

  return (
    <div className="bg-brand-secondary p-6 rounded-lg shadow-lg flex flex-col items-center text-center h-full">
      <h3 className="text-lg font-bold text-brand-cyan mb-4">{name}</h3>
      
      <div className="relative w-48 h-24 overflow-hidden mb-2">
        <div className="absolute top-0 left-0 w-full h-full border-8 border-brand-accent rounded-t-full border-b-0"></div>
        <div className={`absolute top-0 left-0 w-full h-full border-8 border-transparent rounded-t-full border-b-0 clip-path-half-circle ${levelColor[interpretation]}`} style={{ transform: `rotate(${value*1.8}deg)`}}></div>
        <div className="absolute top-full left-1/2 -translate-x-1/2 -translate-y-full w-4 h-4 bg-brand-primary rounded-full"></div>
        <div className="absolute top-full left-1/2 -translate-x-1/2 w-1 h-20 bg-brand-cyan origin-top transition-transform duration-500 ease-out" style={{ transform: `rotate(${rotation}deg)` }}></div>
      </div>

      <p className="text-4xl font-bold text-brand-text">{value}</p>
      <p className={`text-xl font-semibold mb-4 ${levelTextColor[interpretation]}`}>{interpretation}</p>
      <p className="text-sm text-brand-light flex-grow">{description}</p>
    </div>
  );
};

export default IndexGauge;
