
import React, { useState, useCallback } from 'react';
import { Page, CompanyInfo, SelectedTechnology, SimulationResult } from './types';
import Header from './components/Header';
import WelcomePage from './components/WelcomePage';
import SelectionPage from './components/SelectionPage';
import DashboardPage from './components/DashboardPage';
import RecommendationsPage from './components/RecommendationsPage';
import { calculateIndices } from './services/calculationService';

const App: React.FC = () => {
  const [page, setPage] = useState<Page>(Page.WELCOME);
  const [companyInfo, setCompanyInfo] = useState<CompanyInfo | null>(null);
  const [simulationResult, setSimulationResult] = useState<SimulationResult | null>(null);

  const handleStartSimulation = useCallback((info: CompanyInfo) => {
    setCompanyInfo(info);
    setPage(Page.SELECTION);
  }, []);

  const handleCalculate = useCallback((selectedTechnologies: SelectedTechnology[]) => {
    if (!companyInfo) return;
    // This is where a backend call would be made in a real application.
    // For this MVP, we call the local calculation service.
    const indices = calculateIndices(companyInfo, selectedTechnologies);
    setSimulationResult({
      companyInfo,
      selectedTechnologies,
      indices
    });
    setPage(Page.DASHBOARD);
  }, [companyInfo]);

  const handleViewRecommendations = useCallback(() => {
    setPage(Page.RECOMMENDATIONS);
  }, []);

  const handleRedoSimulation = useCallback(() => {
    setSimulationResult(null);
    setPage(Page.WELCOME);
    setCompanyInfo(null);
  }, []);
  
  const renderPage = () => {
    switch (page) {
      case Page.WELCOME:
        return <WelcomePage onStartSimulation={handleStartSimulation} />;
      case Page.SELECTION:
        return <SelectionPage companyInfo={companyInfo!} onCalculate={handleCalculate} />;
      case Page.DASHBOARD:
        if (simulationResult) {
          return <DashboardPage result={simulationResult} onViewRecommendations={handleViewRecommendations} />;
        }
        // Fallback in case state is inconsistent
        handleRedoSimulation();
        return null;
      case Page.RECOMMENDATIONS:
        if (simulationResult) {
          return <RecommendationsPage result={simulationResult} onRedo={handleRedoSimulation} />;
        }
        // Fallback
        handleRedoSimulation();
        return null;
      default:
        return <WelcomePage onStartSimulation={handleStartSimulation} />;
    }
  };

  return (
    <div className="min-h-screen bg-brand-primary font-sans">
      <Header />
      <main className="container mx-auto px-4 py-8 md:px-8 md:py-12">
        {renderPage()}
      </main>
      <footer className="text-center py-6 text-brand-light text-sm">
        <p>Versão 1.0. Desenvolvido por PVolker - Copywriter - 2025</p>
      </footer>
    </div>
  );
};

export default App;
