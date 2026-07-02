import { DemoDashboardClient } from './components/DemoDashboardClient';
import { AggregatedAspect } from './utils/aggregateAspects';

const defaultDict = {
  UPLOAD_DATA_TITLE: "Importar Dados",
  UPLOAD_DATA_DESC: "Faça o upload do seu arquivo JSON para visualizar a própria análise.",
  JSON_FORMAT_TOOLTIP: "[\n  {\n    \"aspecto\": \"string\",\n    \"mencoes\": number,\n    \"sentimento_medio\": number (-1 a 1),\n    \"comentarios\": []\n  }\n]",
  LOAD_JSON: "Carregar JSON",
  NO_DATA_RETURNED: "Nenhum dado retornado para a análise.",
  SCATTERPLOT_TITLE: "Dispersão de Aspectos",
  MENTIONS: "Menções",
  X_AXIS_LABEL: "Volume de Menções",
  SENTIMENT: "Sentimento",
  Y_AXIS_LABEL: "Sentimento Médio",
  LEGEND_COLOR_TITLE: "Cor (Sentimento)",
  LEGEND_NEGATIVE: "Negativo",
  LEGEND_POSITIVE: "Positivo",
  LEGEND_SIZE_TITLE: "Tamanho (Volume)",
  LEGEND_MIN: "Mínimo",
  LEGEND_MAX: "Máximo",
  NO_ASPECT_SELECTED: "Nenhum aspecto selecionado",
  CLICK_TO_VIEW_DETAILS: "Clique em um ponto no gráfico para ver os detalhes",
  OVERALL_SENTIMENT: "Sentimento Geral",
  RELATED_COMMENTS: "Comentários Relacionados",
  USER: "Usuário",
  ANONYMOUS: "Anônimo",
  QUADRANT_GUIDE_TITLE: "Guia de Quadrantes",
  QUADRANT_GUIDE_DESC: "Entenda como interpretar a posição dos aspectos",
  AXIS_X_FREQ: "Frequência",
  AXIS_Y_SENTIMENT: "Sentimento",
  LABEL_POS_SENTIMENT: "Positivo",
  LABEL_NEG_SENTIMENT: "Negativo",
  LABEL_LOW_FREQ: "Baixa",
  LABEL_HIGH_FREQ: "Alta",
  QUADRANT_TOP_LEFT_TITLE: "Oportunidades de Nicho",
  QUADRANT_TOP_LEFT_BADGE: "Baixa Frequência / Sentimento Positivo",
  QUADRANT_TOP_LEFT_DESC: "Aspectos muito elogiados por poucos. Ideal para explorar e expandir.",
  QUADRANT_TOP_RIGHT_TITLE: "Fortalezas",
  QUADRANT_TOP_RIGHT_BADGE: "Alta Frequência / Sentimento Positivo",
  QUADRANT_TOP_RIGHT_DESC: "O que o aplicativo faz de melhor. Manter a qualidade é essencial.",
  QUADRANT_BOTTOM_LEFT_TITLE: "Atenção",
  QUADRANT_BOTTOM_LEFT_BADGE: "Baixa Frequência / Sentimento Negativo",
  QUADRANT_BOTTOM_LEFT_DESC: "Problemas pontuais. Fique de olho para não se tornarem críticos.",
  QUADRANT_BOTTOM_RIGHT_TITLE: "Áreas Críticas",
  QUADRANT_BOTTOM_RIGHT_BADGE: "Alta Frequência / Sentimento Negativo",
  QUADRANT_BOTTOM_RIGHT_DESC: "Problemas frequentes que afetam a experiência. Priorizar correções.",
  INVALID_JSON_FORMAT: "O arquivo JSON não possui o formato esperado (Array de Aspectos).",
  ERROR_READING_JSON: "Erro ao ler o arquivo JSON.",
};

const mockData: AggregatedAspect[] = [
  { aspecto: "Design", mencoes: 120, sentimento_medio: 0.8, comentarios: [] },
  { aspecto: "Preço", mencoes: 450, sentimento_medio: -0.5, comentarios: [] },
  { aspecto: "Performance", mencoes: 300, sentimento_medio: 0.2, comentarios: [] },
  { aspecto: "Atendimento", mencoes: 80, sentimento_medio: 0.9, comentarios: [] },
  { aspecto: "Bateria", mencoes: 210, sentimento_medio: -0.8, comentarios: [] },
  { aspecto: "Câmera", mencoes: 350, sentimento_medio: 0.6, comentarios: [] },
];

function App() {
  return (
    <div className="min-h-screen bg-[#f8fafc] p-4 sm:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-slate-800">Dashboard de Análise de Sentimentos</h1>
          <p className="text-slate-500 mt-2">Demonstração isolada completa com Upload, Legendas e Painel de Detalhes</p>
        </header>

        <DemoDashboardClient
          aggregatedData={mockData}
          dict={defaultDict}
        />
      </div>
    </div>
  );
}

export default App;
