
import React, { useState } from 'react';
import { CompanyInfo, SelectedTechnology, Technology, TechnologyCategory, ImplementationTime } from '../types';
import { TECHNOLOGIES_CATALOG, TECHNOLOGY_CATEGORIES, IMPLEMENTATION_TIMES } from '../constants';
import TechnologyCard from './TechnologyCard';

interface SelectionPageProps {
  companyInfo: CompanyInfo;
  onCalculate: (selectedTechnologies: SelectedTechnology[]) => void;
}

const SelectionPage: React.FC<SelectionPageProps> = ({ companyInfo, onCalculate }) => {
  const [selectedTechnologies, setSelectedTechnologies] = useState<SelectedTechnology[]>([]);
  const [activeCategory, setActiveCategory] = useState<TechnologyCategory | 'Todas'>('Todas');
  const [error, setError] = useState<string | null>(null);

  const handleSelectTechnology = (tech: Technology) => {
    if (!selectedTechnologies.find(st => st.technology.id === tech.id)) {
      setSelectedTechnologies([
        ...selectedTechnologies,
        { technology: tech, timeline: ImplementationTime.MEDIUM },
      ]);
    }
  };

  const handleDeselectTechnology = (techId: string) => {
    setSelectedTechnologies(selectedTechnologies.filter(st => st.technology.id !== techId));
  };
  
  const handleTimelineChange = (techId: string, timeline: ImplementationTime) => {
    setSelectedTechnologies(
      selectedTechnologies.map(st =>
        st.technology.id === techId ? { ...st, timeline } : st
      )
    );
  };

  const handleSubmit = () => {
    if (selectedTechnologies.length === 0) {
      setError('Selecione pelo menos uma tecnologia para continuar.');
      return;
    }
    setError(null);
    onCalculate(selectedTechnologies);
  };
  
  const filteredTechnologies = activeCategory === 'Todas' 
    ? TECHNOLOGIES_CATALOG 
    : TECHNOLOGIES_CATALOG.filter(tech => tech.category === activeCategory);

  return (
    <div className="space-y-12">
      {/* Cabeçalho com informações da empresa */}
      <div className="text-center">
        <h2 className="text-3xl font-bold text-brand-cyan mb-4">Selecione as Tecnologias</h2>
        <p className="text-brand-light text-lg max-w-2xl mx-auto">
          Escolha as tecnologias que sua empresa {companyInfo.sector.toLowerCase()} de porte {companyInfo.size.toLowerCase()} 
          pretende implementar no modelo {companyInfo.model.toLowerCase()}.
        </p>
      </div>

      {/* Módulo 1 & 2: Tecnologias e Temporalidade */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold text-brand-cyan mb-4">Catálogo de Tecnologias</h2>
            <div className="flex flex-wrap gap-2 mb-6">
                {TECHNOLOGY_CATEGORIES.map(cat => (
                    <button key={cat} onClick={() => setActiveCategory(cat)} className={`px-4 py-2 text-sm rounded-full transition-colors ${activeCategory === cat ? 'bg-brand-cyan text-brand-primary font-bold' : 'bg-brand-accent hover:bg-brand-light'}`}>
                        {cat}
                    </button>
                ))}
                 <button onClick={() => setActiveCategory('Todas')} className={`ml-auto px-4 py-2 text-sm rounded-full transition-colors ${activeCategory === 'Todas' ? 'bg-brand-cyan text-brand-primary font-bold' : 'bg-brand-accent hover:bg-brand-light'}`}>
                    Todas
                 </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredTechnologies.map(tech => (
                    <TechnologyCard 
                        key={tech.id} 
                        technology={tech} 
                        onSelect={handleSelectTechnology}
                        isSelected={!!selectedTechnologies.find(st => st.technology.id === tech.id)}
                    />
                ))}
            </div>
        </div>

        <div className="lg:col-span-1">
            <div className="bg-brand-secondary p-6 rounded-lg shadow-md sticky top-8">
                <h2 className="text-2xl font-bold text-brand-cyan mb-4">Tecnologias Selecionadas</h2>
                {selectedTechnologies.length === 0 ? (
                    <p className="text-brand-light">Selecione as tecnologias que pretende adotar.</p>
                ) : (
                    <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-2">
                        {selectedTechnologies.map(({ technology, timeline }) => (
                            <div key={technology.id} className="bg-brand-accent p-4 rounded-md">
                                <div className="flex justify-between items-start">
                                    <h3 className="font-bold text-brand-text mb-2">{technology.name}</h3>
                                    <button onClick={() => handleDeselectTechnology(technology.id)} className="text-red-400 hover:text-red-300 text-xl">&times;</button>
                                </div>
                                <label htmlFor={`timeline-${technology.id}`} className="block text-sm font-medium text-brand-light mb-1">Prazo de Implantação</label>
                                <select 
                                    id={`timeline-${technology.id}`} 
                                    value={timeline} 
                                    onChange={(e) => handleTimelineChange(technology.id, e.target.value as ImplementationTime)} 
                                    className="block w-full bg-brand-primary border-brand-light rounded-md shadow-sm py-2 px-3 text-brand-text focus:outline-none focus:ring-brand-cyan focus:border-brand-cyan"
                                >
                                    {IMPLEMENTATION_TIMES.map(time => <option key={time} value={time}>{time}</option>)}
                                </select>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
      </section>

      {/* Ação Principal */}
      <section className="text-center">
        {error && <p className="text-red-400 mb-4">{error}</p>}
        <button onClick={handleSubmit} className="bg-brand-cyan text-brand-primary font-bold text-xl py-4 px-12 rounded-lg shadow-lg hover:bg-white transition-transform transform hover:scale-105">
          Calcular Custo do Amanhã
        </button>
      </section>
    </div>
  );
};

export default SelectionPage;
