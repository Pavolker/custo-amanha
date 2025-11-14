import React, { useState } from 'react';
import { CompanyInfo } from '../types';
import { COMPANY_SECTORS, COMPANY_SIZES, COMPANY_MODELS } from '../constants';

interface WelcomePageProps {
  onStartSimulation: (companyInfo: CompanyInfo) => void;
}

const WelcomePage: React.FC<WelcomePageProps> = ({ onStartSimulation }) => {
  const [companyInfo, setCompanyInfo] = useState<CompanyInfo>({
    sector: COMPANY_SECTORS[0],
    size: COMPANY_SIZES[0],
    model: COMPANY_MODELS[0],
  });

  const handleCompanyInfoChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setCompanyInfo({ ...companyInfo, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onStartSimulation(companyInfo);
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="max-w-4xl w-full mx-auto px-4">
        {/* Seção de Boas-vindas */}
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-bold text-brand-cyan mb-6">
            Custo do Amanhã
          </h1>
          <p className="text-xl text-brand-light max-w-2xl mx-auto leading-relaxed">
            Descubra o impacto futuro das decisões tecnológicas na sua empresa. 
            Simule diferentes cenários e prepare-se para o amanhã.
          </p>
        </div>

        {/* Card de Cadastro */}
        <div className="bg-brand-secondary rounded-2xl shadow-2xl p-8 md:p-12">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-brand-cyan mb-4">
              Comece sua jornada
            </h2>
            <p className="text-brand-light text-lg">
              Nos conte um pouco sobre sua empresa para personalizar a experiência
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Setor de Atuação */}
              <div className="space-y-3">
                <label htmlFor="sector" className="block text-lg font-semibold text-brand-cyan">
                  Setor de Atuação
                </label>
                <div className="relative">
                  <select 
                    id="sector" 
                    name="sector" 
                    value={companyInfo.sector} 
                    onChange={handleCompanyInfoChange}
                    className="w-full bg-brand-accent border-2 border-brand-accent rounded-lg px-4 py-4 text-brand-text text-lg focus:outline-none focus:border-brand-cyan focus:ring-2 focus:ring-brand-cyan transition-all duration-200 appearance-none cursor-pointer"
                  >
                    {COMPANY_SECTORS.map(s => (
                      <option key={s} value={s} className="bg-brand-secondary">{s}</option>
                    ))}
                  </select>
                  <div className="absolute inset-y-0 right-0 flex items-center px-3 pointer-events-none">
                    <svg className="w-5 h-5 text-brand-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Porte da Empresa */}
              <div className="space-y-3">
                <label htmlFor="size" className="block text-lg font-semibold text-brand-cyan">
                  Porte da Empresa
                </label>
                <div className="relative">
                  <select 
                    id="size" 
                    name="size" 
                    value={companyInfo.size} 
                    onChange={handleCompanyInfoChange}
                    className="w-full bg-brand-accent border-2 border-brand-accent rounded-lg px-4 py-4 text-brand-text text-lg focus:outline-none focus:border-brand-cyan focus:ring-2 focus:ring-brand-cyan transition-all duration-200 appearance-none cursor-pointer"
                  >
                    {COMPANY_SIZES.map(s => (
                      <option key={s} value={s} className="bg-brand-secondary">{s}</option>
                    ))}
                  </select>
                  <div className="absolute inset-y-0 right-0 flex items-center px-3 pointer-events-none">
                    <svg className="w-5 h-5 text-brand-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Modelo de Negócio */}
              <div className="space-y-3">
                <label htmlFor="model" className="block text-lg font-semibold text-brand-cyan">
                  Modelo de Negócio
                </label>
                <div className="relative">
                  <select 
                    id="model" 
                    name="model" 
                    value={companyInfo.model} 
                    onChange={handleCompanyInfoChange}
                    className="w-full bg-brand-accent border-2 border-brand-accent rounded-lg px-4 py-4 text-brand-text text-lg focus:outline-none focus:border-brand-cyan focus:ring-2 focus:ring-brand-cyan transition-all duration-200 appearance-none cursor-pointer"
                  >
                    {COMPANY_MODELS.map(m => (
                      <option key={m} value={m} className="bg-brand-secondary">{m}</option>
                    ))}
                  </select>
                  <div className="absolute inset-y-0 right-0 flex items-center px-3 pointer-events-none">
                    <svg className="w-5 h-5 text-brand-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            {/* Botão de Ação */}
            <div className="text-center pt-6">
              <button 
                type="submit"
                className="bg-gradient-to-r from-brand-cyan to-blue-500 text-brand-primary font-bold text-xl px-12 py-4 rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center mx-auto space-x-3"
              >
                <span>Iniciar Simulação</span>
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </button>
            </div>
          </form>
        </div>

        {/* Informações Adicionais */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          <div className="bg-brand-secondary rounded-lg p-6">
            <div className="text-brand-cyan text-3xl mb-3">🎯</div>
            <h3 className="text-lg font-semibold text-brand-cyan mb-2">Personalizado</h3>
            <p className="text-brand-light text-sm">Resultados adaptados ao seu setor e porte</p>
          </div>
          <div className="bg-brand-secondary rounded-lg p-6">
            <div className="text-brand-cyan text-3xl mb-3">⚡</div>
            <h3 className="text-lg font-semibold text-brand-cyan mb-2">Rápido</h3>
            <p className="text-brand-light text-sm">Simulação instantânea e precisa</p>
          </div>
          <div className="bg-brand-secondary rounded-lg p-6">
            <div className="text-brand-cyan text-3xl mb-3">📊</div>
            <h3 className="text-lg font-semibold text-brand-cyan mb-2">Completo</h3>
            <p className="text-brand-light text-sm">Análise detalhada com recomendações</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WelcomePage;