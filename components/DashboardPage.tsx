
import React from 'react';
import { SimulationResult } from '../types';
import { getIndexInterpretation, getDashboardSummary } from '../services/calculationService';
import IndexGauge from './IndexGauge';

interface DashboardPageProps {
  result: SimulationResult;
  onViewRecommendations: () => void;
}

const DashboardPage: React.FC<DashboardPageProps> = ({ result, onViewRecommendations }) => {
  const { indices } = result;

  return (
    <div className="space-y-12 animate-fade-in">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-brand-cyan">Resultados do Custo do Amanhã</h2>
        <p className="text-brand-light mt-2 max-w-2xl mx-auto">Esta é uma visão clara dos índices gerados com base nas suas seleções. Eles representam as pressões e oportunidades futuras para o seu negócio.</p>
      </div>

      {/* Módulo 4: Visualização dos Índices */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <IndexGauge 
          name="DDI - Deflationary Dependency Index" 
          value={indices.ddi} 
          interpretation={getIndexInterpretation(indices.ddi)}
          description="Mede o risco de compressão de margens devido à automação e aumento de eficiência no setor."
        />
        <IndexGauge 
          name="CCI - Cultural Cognition Index" 
          value={indices.cci}
          interpretation={getIndexInterpretation(indices.cci)} 
          description="Avalia a força do valor simbólico e relacional da sua marca, essencial para se diferenciar de concorrentes."
        />
        <IndexGauge 
          name="VSI - Value Sustainability Index" 
          value={indices.vsi} 
          interpretation={getIndexInterpretation(indices.vsi)}
          description="Indica a resiliência do seu modelo de negócio em cenários de superprodução e comoditização."
        />
      </section>

      {/* Resumo Textual */}
      <section className="bg-brand-secondary p-6 rounded-lg shadow-md max-w-4xl mx-auto">
          <h3 className="text-2xl font-bold text-brand-cyan mb-3">Resumo da Situação</h3>
          <p className="text-brand-light leading-relaxed">{getDashboardSummary(indices)}</p>
      </section>

      {/* Ação de Navegação */}
      <section className="text-center">
        <button onClick={onViewRecommendations} className="bg-brand-cyan text-brand-primary font-bold text-xl py-4 px-12 rounded-lg shadow-lg hover:bg-white transition-transform transform hover:scale-105">
          Ver Recomendações e Contramedidas
        </button>
      </section>
    </div>
  );
};

export default DashboardPage;
