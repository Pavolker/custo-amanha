
import { Technology, TechnologyCategory, ImplementationTime } from './types';

export const TECHNOLOGY_CATEGORIES: TechnologyCategory[] = ['Automação', 'Digitalização', 'IA Aplicada', 'Dados', 'Eficiência Física', 'Marketing', 'Segurança'];

export const COMPANY_SECTORS = ['Indústria', 'Comércio', 'Serviços', 'Tecnologia', 'Outros'];
export const COMPANY_SIZES = ['Micro', 'Pequena', 'Média', 'Grande'];
export const COMPANY_MODELS = ['Produto', 'Serviço', 'Misto'];
export const IMPLEMENTATION_TIMES = Object.values(ImplementationTime);

export const TECHNOLOGIES_CATALOG: Technology[] = [
  // Automação - Tecnologias Modernas
  {
    "id": "auto1", "name": "RPA (Automação de Processos Robóticos)", "description": "Automatiza tarefas repetitivas em sistemas de software.", "category": "Automação",
    "cost_range": { "min": 5000, "avg": 15000, "max": 30000 }, "params": { "E": 9, "P": 8, "R": 2, "S": 3 }
  },
  {
    "id": "auto2", "name": "Linha de Produção Automatizada", "description": "Usa robôs e sistemas para fabricar produtos com mínima intervenção humana.", "category": "Automação",
    "cost_range": { "min": 100000, "avg": 500000, "max": 2000000 }, "params": { "E": 10, "P": 10, "R": 1, "S": 2 }
  },
  {
    "id": "auto3", "name": "Cobots (Robôs Colaborativos)", "description": "Robôs que trabalham seguramente ao lado de humanos em tarefas de precisão.", "category": "Automação",
    "cost_range": { "min": 25000, "avg": 80000, "max": 200000 }, "params": { "E": 8, "P": 9, "R": 6, "S": 4 }
  },
  {
    "id": "auto4", "name": "Digital Twin Industrial", "description": "Réplica virtual de ativos físicos para monitoramento e otimização preditiva.", "category": "Automação",
    "cost_range": { "min": 50000, "avg": 150000, "max": 500000 }, "params": { "E": 9, "P": 7, "R": 3, "S": 8 }
  },
  {
    "id": "auto5", "name": "Hyperautomation", "description": "Combina RPA, IA e ML para automação completa de processos empresariais.", "category": "Automação",
    "cost_range": { "min": 30000, "avg": 120000, "max": 400000 }, "params": { "E": 10, "P": 9, "R": 4, "S": 6 }
  },
  
  // Digitalização - Tecnologias Modernas
  {
    "id": "digi1", "name": "ERP (Sistema de Gestão Integrada)", "description": "Centraliza informações e processos de toda a empresa.", "category": "Digitalização",
    "cost_range": { "min": 10000, "avg": 50000, "max": 150000 }, "params": { "E": 8, "P": 7, "R": 5, "S": 4 }
  },
  {
    "id": "digi2", "name": "CRM (Gestão de Relacionamento com o Cliente)", "description": "Gerencia interações com clientes e prospects para melhorar relacionamentos.", "category": "Digitalização",
    "cost_range": { "min": 2000, "avg": 10000, "max": 40000 }, "params": { "E": 6, "P": 5, "R": 9, "S": 7 }
  },
  {
    "id": "digi3", "name": "Low-Code/No-Code Platform", "description": "Desenvolvimento de aplicativos sem codificação tradicional.", "category": "Digitalização",
    "cost_range": { "min": 5000, "avg": 25000, "max": 80000 }, "params": { "E": 7, "P": 8, "R": 6, "S": 5 }
  },
  {
    "id": "digi4", "name": "Realidade Aumentada (AR) Enterprise", "description": "Sobreposição digital de informações no mundo real para treinamento e manutenção.", "category": "Digitalização",
    "cost_range": { "min": 15000, "avg": 60000, "max": 200000 }, "params": { "E": 6, "P": 5, "R": 8, "S": 9 }
  },
  {
    "id": "digi5", "name": "Blockchain Empresarial", "description": "Registro distribuído seguro para rastreabilidade e contratos inteligentes.", "category": "Digitalização",
    "cost_range": { "min": 20000, "avg": 80000, "max": 300000 }, "params": { "E": 5, "P": 6, "R": 7, "S": 8 }
  },
  
  // IA Aplicada - Tecnologias Modernas
  {
    "id": "ia1", "name": "Chatbot com IA para Atendimento", "description": "Usa inteligência artificial para responder perguntas de clientes 24/7.", "category": "IA Aplicada",
    "cost_range": { "min": 3000, "avg": 12000, "max": 25000 }, "params": { "E": 7, "P": 6, "R": 8, "S": 6 }
  },
  {
    "id": "ia2", "name": "Sistema de Recomendação", "description": "Personaliza a experiência do usuário sugerindo produtos ou conteúdos.", "category": "IA Aplicada",
    "cost_range": { "min": 8000, "avg": 25000, "max": 60000 }, "params": { "E": 5, "P": 6, "R": 9, "S": 8 }
  },
  {
    "id": "ia3", "name": "Computer Vision Industrial", "description": "Análise visual automatizada para controle de qualidade e segurança.", "category": "IA Aplicada",
    "cost_range": { "min": 25000, "avg": 70000, "max": 180000 }, "params": { "E": 8, "P": 9, "R": 3, "S": 7 }
  },
  {
    "id": "ia4", "name": "Processamento de Linguagem Natural (NLP)", "description": "Análise e geração de texto humano para documentos e comunicações.", "category": "IA Aplicada",
    "cost_range": { "min": 15000, "avg": 45000, "max": 120000 }, "params": { "E": 6, "P": 7, "R": 5, "S": 9 }
  },
  {
    "id": "ia5", "name": "IA Generativa para Conteúdo", "description": "Criação automática de textos, imagens e vídeos para marketing.", "category": "IA Aplicada",
    "cost_range": { "min": 8000, "avg": 30000, "max": 80000 }, "params": { "E": 5, "P": 8, "R": 7, "S": 9 }
  },
  
  // Dados - Tecnologias Modernas
  {
    "id": "data1", "name": "Plataforma de Business Intelligence (BI)", "description": "Coleta e analisa dados para gerar insights e apoiar decisões.", "category": "Dados",
    "cost_range": { "min": 4000, "avg": 20000, "max": 50000 }, "params": { "E": 7, "P": 8, "R": 4, "S": 5 }
  },
  {
    "id": "data2", "name": "Data Lakehouse", "description": "Arquitetura unificada para armazenar e processar dados estruturados e não estruturados.", "category": "Dados",
    "cost_range": { "min": 15000, "avg": 70000, "max": 200000 }, "params": { "E": 8, "P": 9, "R": 3, "S": 4 }
  },
  {
    "id": "data3", "name": "Analytics com IA Preditiva", "description": "Previsão de tendências e comportamentos usando machine learning.", "category": "Dados",
    "cost_range": { "min": 12000, "avg": 50000, "max": 150000 }, "params": { "E": 7, "P": 9, "R": 4, "S": 6 }
  },
  {
    "id": "data4", "name": "Edge Computing", "description": "Processamento de dados próximo à fonte para reduzir latência.", "category": "Dados",
    "cost_range": { "min": 20000, "avg": 75000, "max": 250000 }, "params": { "E": 8, "P": 7, "R": 2, "S": 5 }
  },
  {
    "id": "data5", "name": "Streaming Analytics", "description": "Análise de dados em tempo real para decisões instantâneas.", "category": "Dados",
    "cost_range": { "min": 10000, "avg": 40000, "max": 120000 }, "params": { "E": 9, "P": 8, "R": 3, "S": 4 }
  },
  
  // Eficiência Física - Tecnologias Modernas
  {
    "id": "ef1", "name": "Sensores IoT para Eficiência Energética", "description": "Monitora e otimiza o consumo de energia em tempo real.", "category": "Eficiência Física",
    "cost_range": { "min": 2000, "avg": 8000, "max": 20000 }, "params": { "E": 9, "P": 4, "R": 2, "S": 6 }
  },
  {
    "id": "ef2", "name": "Gestão Inteligente de Energia", "description": "Sistema AI-powered para otimização energética preditiva.", "category": "Eficiência Física",
    "cost_range": { "min": 15000, "avg": 55000, "max": 150000 }, "params": { "E": 9, "P": 6, "R": 3, "S": 7 }
  },
  {
    "id": "ef3", "name": "Manutenção Preditiva com IA", "description": "Previsão de falhas em equipamentos antes que ocorram.", "category": "Eficiência Física",
    "cost_range": { "min": 25000, "avg": 80000, "max": 200000 }, "params": { "E": 8, "P": 9, "R": 4, "S": 6 }
  },
  {
    "id": "ef4", "name": "Smart Building Integration", "description": "Automação predial inteligente para conforto e eficiência.", "category": "Eficiência Física",
    "cost_range": { "min": 30000, "avg": 100000, "max": 400000 }, "params": { "E": 8, "P": 6, "R": 5, "S": 8 }
  },
  {
    "id": "ef5", "name": "Otimização de Rota com IA", "description": "Redução de custos logísticos através de rotas inteligentes.", "category": "Eficiência Física",
    "cost_range": { "min": 8000, "avg": 35000, "max": 100000 }, "params": { "E": 9, "P": 7, "R": 3, "S": 5 }
  },
  
  // Marketing - Tecnologias Modernas
  {
    "id": "mkt1", "name": "Automação de Marketing", "description": "Gerencia campanhas e nutre leads de forma automatizada.", "category": "Marketing",
    "cost_range": { "min": 1000, "avg": 5000, "max": 15000 }, "params": { "E": 6, "P": 7, "R": 8, "S": 7 }
  },
  {
    "id": "mkt2", "name": "Personalização com IA", "description": "Experiências customizadas para cada cliente em tempo real.", "category": "Marketing",
    "cost_range": { "min": 12000, "avg": 40000, "max": 120000 }, "params": { "E": 5, "P": 8, "R": 10, "S": 8 }
  },
  {
    "id": "mkt3", "name": "Marketing de Influência com Analytics", "description": "Gestão e análise de campanhas com influenciadores digitais.", "category": "Marketing",
    "cost_range": { "min": 5000, "avg": 25000, "max": 80000 }, "params": { "E": 4, "P": 7, "R": 9, "S": 8 }
  },
  {
    "id": "mkt4", "name": "Realidade Aumentada no Varejo", "description": "Experiências imersivas para visualização de produtos.", "category": "Marketing",
    "cost_range": { "min": 20000, "avg": 70000, "max": 200000 }, "params": { "E": 5, "P": 6, "R": 9, "S": 10 }
  },
  {
    "id": "mkt5", "name": "SEO Semântico com IA", "description": "Otimização de conteúdo para buscas inteligentes e voice search.", "category": "Marketing",
    "cost_range": { "min": 3000, "avg": 15000, "max": 50000 }, "params": { "E": 6, "P": 8, "R": 7, "S": 9 }
  },
  
  // Segurança - Tecnologias Modernas
  {
    "id": "sec1", "name": "Solução de Cibersegurança Avançada (EDR)", "description": "Detecta e responde a ameaças cibernéticas em tempo real.", "category": "Segurança",
    "cost_range": { "min": 5000, "avg": 18000, "max": 40000 }, "params": { "E": 5, "P": 5, "R": 4, "S": 5 }
  },
  {
    "id": "sec2", "name": "Zero Trust Security", "description": "Modelo de segurança que verifica continuamente todos os acessos.", "category": "Segurança",
    "cost_range": { "min": 25000, "avg": 85000, "max": 250000 }, "params": { "E": 4, "P": 6, "R": 3, "S": 8 }
  },
  {
    "id": "sec3", "name": "Detecção de Fraude com IA", "description": "Análise comportamental para prevenção de fraudes financeiras.", "category": "Segurança",
    "cost_range": { "min": 15000, "avg": 50000, "max": 150000 }, "params": { "E": 6, "P": 7, "R": 5, "S": 7 }
  },
  {
    "id": "sec4", "name": "Criptografia Quântica", "description": "Segurança avançada contra ameaças de computação quântica.", "category": "Segurança",
    "cost_range": { "min": 50000, "avg": 200000, "max": 800000 }, "params": { "E": 3, "P": 4, "R": 2, "S": 10 }
  },
  {
    "id": "sec5", "name": "Biometria Multimodal", "description": "Autenticação por múltiplos fatores biométricos avançados.", "category": "Segurança",
    "cost_range": { "min": 10000, "avg": 40000, "max": 120000 }, "params": { "E": 5, "P": 6, "R": 8, "S": 8 }
  }
];
