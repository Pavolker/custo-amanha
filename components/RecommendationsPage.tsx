
import React, { useState } from 'react';
import { SimulationResult } from '../types';
import { getIndexInterpretation, getDDIRecommendations, getCCIRecommendations, getVSIRecommendations, getTomorrowReport } from '../services/calculationService';

interface RecommendationsPageProps {
  result: SimulationResult;
  onRedo: () => void;
}

const RecommendationBlock: React.FC<{ title: string; value: number; recommendations: string[] }> = ({ title, value, recommendations }) => {
    const interpretation = getIndexInterpretation(value);
    
    const levelColor = {
        'Baixo': 'text-green-400',
        'Moderado': 'text-yellow-400',
        'Alto': 'text-red-400',
    };

    return (
        <div className="bg-brand-accent p-6 rounded-lg">
            <h3 className="text-xl font-bold text-brand-cyan">{title}</h3>
            <p className="mb-4 font-semibold">
                Valor: {value} - Nível: <span className={levelColor[interpretation]}>{interpretation}</span>
            </p>
            <ul className="list-disc list-inside space-y-2 text-brand-light">
                {recommendations.map((rec, index) => <li key={index}>{rec}</li>)}
            </ul>
        </div>
    );
};


const RecommendationsPage: React.FC<RecommendationsPageProps> = ({ result, onRedo }) => {
  const { indices } = result;
  const [copied, setCopied] = useState(false);

  const ddiLevel = getIndexInterpretation(indices.ddi);
  // CCI is inverted in logic: low score means high need for action, so we treat 'Alto' as the trigger for strong recommendations.
  const cciLevelForRecs = getIndexInterpretation(100 - indices.cci);
  const vsiLevel = getIndexInterpretation(indices.vsi);

  const tomorrowReportText = getTomorrowReport(indices);

  const handleExport = () => {
    navigator.clipboard.writeText(tomorrowReportText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  
  return (
    <div className="space-y-12 animate-fade-in">
        <div className="text-center">
            <h2 className="text-3xl font-bold text-brand-cyan">Medidas Recomendadas para o Amanhã</h2>
            <p className="text-brand-light mt-2 max-w-2xl mx-auto">Traduza os índices em ações práticas para fortalecer seu negócio.</p>
        </div>

        {/* Módulo 5 e 6: Recomendações e Relatório */}
        <section className="bg-brand-secondary p-6 md:p-8 rounded-lg shadow-lg space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <RecommendationBlock title="DDI – Risco deflacionário e compressão de margens" value={indices.ddi} recommendations={getDDIRecommendations(ddiLevel)} />
                <RecommendationBlock title="CCI – Valor simbólico, relacional e humano" value={indices.cci} recommendations={getCCIRecommendations(cciLevelForRecs)} />
                <RecommendationBlock title="VSI – Resiliência em cenários de superprodução" value={indices.vsi} recommendations={getVSIRecommendations(vsiLevel)} />
            </div>

            <div className="bg-brand-primary p-6 rounded-lg">
                <h3 className="text-2xl font-bold text-brand-cyan mb-3">Relatório do Amanhã</h3>
                <p className="text-brand-light leading-relaxed">{tomorrowReportText}</p>
            </div>
        </section>

        {/* Opções Finais */}
        <section className="flex flex-col md:flex-row justify-center items-center gap-4">
            <button onClick={onRedo} className="bg-brand-accent text-brand-text font-bold text-lg py-3 px-8 rounded-lg shadow-lg hover:bg-brand-light transition-colors">
                Refazer Simulação
            </button>
            <button onClick={handleExport} className="bg-brand-cyan text-brand-primary font-bold text-lg py-3 px-8 rounded-lg shadow-lg hover:bg-white transition-colors">
                {copied ? 'Copiado!' : 'Exportar Resumo'}
            </button>
        </section>
    </div>
  );
};

export default RecommendationsPage;
