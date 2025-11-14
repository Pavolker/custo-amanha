
import React from 'react';
import { Technology } from '../types';

interface TechnologyCardProps {
  technology: Technology;
  isSelected: boolean;
  onSelect: (technology: Technology) => void;
}

const TechnologyCard: React.FC<TechnologyCardProps> = ({ technology, isSelected, onSelect }) => {
  return (
    <div className={`bg-brand-secondary p-5 rounded-lg shadow-md border-2 transition-all ${isSelected ? 'border-brand-cyan' : 'border-transparent'}`}>
      <h3 className="text-xl font-bold text-brand-text">{technology.name}</h3>
      <p className="text-sm text-brand-light mt-1 mb-3 h-10">{technology.description}</p>
      <div className="text-xs mb-4">
        <span className="font-semibold text-brand-cyan bg-brand-accent px-2 py-1 rounded-full">{technology.category}</span>
      </div>
      <div className="flex justify-between items-center">
        <div className="text-sm text-brand-light">
          Custo: <span className="font-mono text-brand-text">
            {technology.cost_range.min.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })} - {technology.cost_range.max.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
          </span>
        </div>
        <button 
          onClick={() => onSelect(technology)} 
          disabled={isSelected}
          className={`px-4 py-2 rounded-md font-bold text-sm transition-colors ${isSelected ? 'bg-brand-accent text-brand-light cursor-not-allowed' : 'bg-brand-cyan text-brand-primary hover:bg-white'}`}
        >
          {isSelected ? 'Selecionado' : 'Selecionar'}
        </button>
      </div>
    </div>
  );
};

export default TechnologyCard;
