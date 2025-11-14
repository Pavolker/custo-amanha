
import { CompanyInfo, SelectedTechnology, ImplementationTime, Indices } from '../types';

/**
 * Simulates the calculation of indices.
 * In a real-world scenario, this logic would be on a backend server
 * and potentially involve a more complex model.
 */
export const calculateIndices = (
  companyInfo: CompanyInfo,
  selectedTechnologies: SelectedTechnology[]
): Indices => {
  if (selectedTechnologies.length === 0) {
    return { ddi: 0, cci: 0, vsi: 0 };
  }

  const timeMultiplier: Record<ImplementationTime, number> = {
    [ImplementationTime.IMMEDIATE]: 1.5,
    [ImplementationTime.SHORT]: 1.2,
    [ImplementationTime.MEDIUM]: 1.0,
    [ImplementationTime.LONG]: 0.8,
  };

  let ddiTotal = 0;
  let cciTotal = 0;
  let vsiTotal = 0;
  
  selectedTechnologies.forEach(({ technology, timeline }) => {
    const multiplier = timeMultiplier[timeline];
    ddiTotal += (technology.params.E + technology.params.P) * multiplier;
    cciTotal += (technology.params.R + technology.params.S) * multiplier;
    vsiTotal += (technology.params.S + technology.params.E - technology.params.P/2) * multiplier;
  });

  const techCount = selectedTechnologies.length;
  // Normalization: Max possible score for E,P,R,S is 10. Max multiplier is 1.5.
  const maxDDI = techCount * (10 + 10) * 1.5;
  const maxCCI = techCount * (10 + 10) * 1.5;
  const maxVSI = techCount * (10 + 10) * 1.5; // Simplified max

  const ddi = Math.min(100, Math.max(0, (ddiTotal / maxDDI) * 100));
  const cci = Math.min(100, Math.max(0, (cciTotal / maxCCI) * 100));
  const vsi = Math.min(100, Math.max(0, (vsiTotal / maxVSI) * 100));

  return {
    ddi: Math.round(ddi),
    cci: Math.round(cci),
    vsi: Math.round(vsi),
  };
};

export const getIndexInterpretation = (value: number): 'Baixo' | 'Moderado' | 'Alto' => {
  if (value < 40) return 'Baixo';
  if (value < 70) return 'Moderado';
  return 'Alto';
};

export const getDashboardSummary = (indices: Indices): string => {
  const ddiLevel = getIndexInterpretation(indices.ddi).toLowerCase();
  const cciLevel = getIndexInterpretation(indices.cci).toLowerCase();
  const vsiLevel = getIndexInterpretation(indices.vsi).toLowerCase();

  return `Seu DDI ${ddiLevel} indica a pressão sobre as margens de lucro devido à automação. O CCI ${cciLevel} reflete a necessidade de reforçar o valor simbólico e relacional da sua marca. Finalmente, um VSI ${vsiLevel} sugere sua atual capacidade de resiliência em cenários de superprodução e comoditização.`;
};

export const getDDIRecommendations = (level: 'Baixo' | 'Moderado' | 'Alto'): string[] => {
  switch (level) {
    case 'Alto':
      return [
        "Revise sua estrutura de custos para identificar novas eficiências.",
        "Invista em diferenciação de produto/serviço para justificar preços mais altos.",
        "Crie modelos de negócio baseados em assinatura ou serviço para gerar receita recorrente."
      ];
    case 'Moderado':
      return [
        "Monitore os preços da concorrência e o impacto da automação no seu setor.",
        "Otimize processos internos para melhorar as margens de forma proativa.",
        "Busque agregar valor ao seu produto/serviço que não possa ser facilmente comoditizado."
      ];
    case 'Baixo':
      return [
        "Continue focando em seu nicho de mercado e proposta de valor única.",
        "Mantenha um controle de custos eficiente, mesmo sem pressão externa imediata.",
        "Explore tecnologias de forma gradual para manter a competitividade sem investimentos massivos."
      ];
  }
};

export const getCCIRecommendations = (level: 'Baixo' | 'Moderado' | 'Alto'): string[] => {
    // Invertido: CCI Alto é bom, Baixo é ruim
  switch (level) {
    case 'Alto': // na verdade, um CCI baixo (ruim)
      return [
        "Reforce a identidade da sua marca e seus valores em toda a comunicação.",
        "Invista em marketing de experiência e crie uma comunidade em torno da sua marca.",
        "Melhore a jornada do cliente, focando em pontos de contato humanos e personalizados."
      ];
    case 'Moderado':
      return [
        "Colete feedback dos clientes para entender melhor a percepção de valor da sua marca.",
        "Crie conteúdo que conte a história da sua empresa e seus diferenciais.",
        "Personalize a comunicação com seus clientes para aumentar o engajamento."
      ];
    case 'Baixo': // na verdade, um CCI alto (bom)
      return [
        "Sua marca já possui forte valor simbólico. Mantenha a consistência.",
        "Continue a inovar na experiência do cliente para se manter à frente.",
        "Use seus clientes fiéis como embaixadores da marca."
      ];
  }
};

export const getVSIRecommendations = (level: 'Baixo' | 'Moderado' | 'Alto'): string[] => {
    // VSI Baixo é ruim
  switch (level) {
    case 'Alto':
        return [
            "Sua empresa demonstra alta resiliência. Continue diversificando e inovando.",
            "Explore novos mercados ou nichos adjacentes para expandir sua atuação.",
            "Monitore tendências emergentes para antecipar mudanças no mercado."
        ];
    case 'Moderado':
        return [
            "Avalie seu mix de produtos/serviços para identificar dependências.",
            "Desenvolva um plano de contingência para cenários de queda de demanda.",
            "Fortaleça o relacionamento com seu nicho de mercado principal."
        ];
    case 'Baixo':
        return [
            "Diversifique suas fontes de receita e mix de produtos/serviços com urgência.",
            "Identifique e aprofunde seu relacionamento com um nicho de mercado específico.",
            "Adote um ritmo de inovação mais cauteloso para evitar investimentos de alto risco."
        ];
  }
};

export const getTomorrowReport = (indices: Indices): string => {
    const { ddi, cci, vsi } = indices;
    let report = 'Seu relatório do amanhã indica que ';
    
    if (ddi > 70) {
        report += 'a dimensão mais pressionada é a financeira, com alto risco de compressão de margens. A prioridade deve ser a diferenciação e otimização de custos. ';
    } else if (ddi > 40) {
        report += 'há uma pressão moderada sobre suas margens, exigindo atenção à eficiência. ';
    } else {
        report += 'a pressão sobre margens é baixa, permitindo foco estratégico em outras áreas. ';
    }

    if (cci < 40) {
        report += 'O valor simbólico e relacional da sua marca precisa de reforço urgente para evitar a comoditização. ';
    } else if (cci < 70) {
        report += 'É importante continuar construindo o valor percebido da sua marca. ';
    }

    if (vsi < 40) {
        report += 'Sua resiliência a cenários de superprodução é baixa, tornando a diversificação e o foco em nichos uma medida crítica.';
    } else if (vsi < 70) {
        report += 'Sua resiliência pode ser aprimorada através de um mix de produtos mais robusto.';
    }

    return report;
}
