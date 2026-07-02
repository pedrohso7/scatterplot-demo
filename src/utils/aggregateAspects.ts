import { AnalyzedAspect } from "./nlpApi";

export interface AggregatedAspect {
  aspecto: string;
  mencoes: number;
  sentimento_medio: number;
  comentarios: AnalyzedAspect[];
}

export const aggregateAspects = (data: AnalyzedAspect[]): AggregatedAspect[] => {
  const map = new Map<string, AggregatedAspect>();

  data.forEach((item) => {
    // Some aspects might come in lowercase or capitalized differently. We normalize it.
    const aspectoName = item.aspecto.charAt(0).toUpperCase() + item.aspecto.slice(1).toLowerCase();

    if (!map.has(aspectoName)) {
      map.set(aspectoName, {
        aspecto: aspectoName,
        mencoes: 0,
        sentimento_medio: 0,
        comentarios: [],
      });
    }

    const agg = map.get(aspectoName)!;
    agg.mencoes += 1;
    agg.sentimento_medio += item.sentimento_score;
    agg.comentarios.push(item);
  });

  // Calculate average
  const result = Array.from(map.values()).map((agg) => {
    agg.sentimento_medio = Number((agg.sentimento_medio / agg.mencoes).toFixed(3));
    return agg;
  });

  return result;
};
