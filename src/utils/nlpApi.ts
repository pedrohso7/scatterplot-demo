export interface AnalyzedAspect {
  aspecto: string;
  polaridade: "Positivo" | "Negativo" | "Neutro";
  sentimento_score: number;
  texto_analisado: string;
  usuario_id: string;
}

export interface AnalyzeResponse {
  status: string;
  data: AnalyzedAspect[];
}
