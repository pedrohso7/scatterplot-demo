"use client";

import { useMemo } from "react";
import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  ZAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
  Cell,
} from "recharts";
import { AggregatedAspect } from "../utils/aggregateAspects";

// Função para interpolar cores (Conceito de Data Viz: uso de cores contínuas para dados contínuos)
const interpolateColor = (color1: string, color2: string, factor: number) => {
  const hex = (c: string) => parseInt(c.slice(1), 16);
  const r1 = hex(color1) >> 16;
  const g1 = (hex(color1) >> 8) & 0xff;
  const b1 = hex(color1) & 0xff;
  const r2 = hex(color2) >> 16;
  const g2 = (hex(color2) >> 8) & 0xff;
  const b2 = hex(color2) & 0xff;

  const r = Math.round(r1 + factor * (r2 - r1));
  const g = Math.round(g1 + factor * (g2 - g1));
  const b = Math.round(b1 + factor * (b2 - b1));

  return `#${(1 << 24 | r << 16 | g << 8 | b).toString(16).slice(1)}`;
};

const getSentimentColor = (sentiment: number) => {
  // Paleta divergente Acessível (Colorblind-safe): Slate-400 -> Teal-500 (Positivo) / Orange-500 (Negativo)
  if (sentiment === 0) return "#94a3b8";
  if (sentiment > 0) {
    return interpolateColor("#94a3b8", "#14b8a6", sentiment); // Teal 500
  } else {
    return interpolateColor("#94a3b8", "#f97316", Math.abs(sentiment)); // Orange 500
  }
};

interface AspectScatterplotProps {
  data: AggregatedAspect[];
  onSelectAspect: (aspect: AggregatedAspect) => void;
  selectedAspect?: AggregatedAspect | null;
  dict: any;
}

const CustomTooltip = ({ active, payload, dict }: any) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload as AggregatedAspect;
    return (
      <div className="bg-white/95 backdrop-blur-sm p-4 border border-slate-100 rounded-xl shadow-lg text-sm text-slate-800">
        <p className="font-bold text-slate-900 mb-2 flex items-center gap-2">
          <span className="w-3 h-3 rounded-full shadow-sm" style={{ backgroundColor: getSentimentColor(data.sentimento_medio) }}></span>
          {data.aspecto}
        </p>
        <div className="flex flex-col gap-1">
          <p className="flex justify-between gap-4">
            <span className="text-slate-500">{dict.MENTIONS}</span> 
            <span className="font-semibold text-slate-700">{data.mencoes}</span>
          </p>
          <p className="flex justify-between gap-4">
            <span className="text-slate-500">{dict.SENTIMENT}</span>
            <span className={`font-semibold ${data.sentimento_medio >= 0 ? "text-teal-600" : "text-orange-600"}`}>
              {data.sentimento_medio > 0 ? "+" : ""}{data.sentimento_medio.toFixed(2)}
            </span>
          </p>
        </div>
      </div>
    );
  }
  return null;
};

export const AspectScatterplot: React.FC<AspectScatterplotProps> = ({
  data,
  onSelectAspect,
  selectedAspect,
  dict,
}) => {
  const { xReference, xMax, clampedData } = useMemo(() => {
    if (data.length === 0) return { xReference: 0, xMax: 10, clampedData: [] };
    
    // Cálculo da Média Aritmética
    const sumMentions = data.reduce((acc, d) => acc + d.mencoes, 0);
    const mean = sumMentions / data.length;
    
    // Para garantir que os quadrantes tenham tamanhos exatos e simétricos na tela,
    // a linha de referência será a média, e o limite máximo do gráfico será exatamente o dobro da média.
    const xReference = mean;
    const xMax = mean * 2;
    
    // Truncando o eixo X dos outliers para renderizarem na borda visual direita sem esticar a escala
    const clampedData = data.map(d => ({
      ...d,
      renderedMentions: Math.min(d.mencoes, xMax)
    }));

    return { xReference, xMax, clampedData };
  }, [data]);

  return (
    <div className="w-full h-full min-h-[600px] bg-white rounded-lg shadow-sm border p-4">
      <h3 className="text-lg font-semibold text-slate-800 mb-4 text-center tracking-tight">
        {dict.SCATTERPLOT_TITLE}
      </h3>
      <ResponsiveContainer width="100%" height={600}>
        <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
          <XAxis
            type="number"
            dataKey="renderedMentions"
            name={dict.MENTIONS}
            domain={[0, xMax === 0 ? 10 : xMax]}
            tickCount={5}
            label={{ value: dict.X_AXIS_LABEL, position: "bottom", offset: 0, style: { fill: '#64748b', fontSize: 13, fontWeight: 500 } }}
            tick={{ fill: '#94a3b8', fontSize: 12 }}
            axisLine={{ stroke: '#e2e8f0' }}
            tickLine={{ stroke: '#e2e8f0' }}
          />
          <YAxis
            type="number"
            dataKey="sentimento_medio"
            name={dict.SENTIMENT}
            domain={[-1, 1]}
            tickCount={5}
            label={{ value: dict.Y_AXIS_LABEL, angle: -90, position: "insideLeft", style: { fill: '#64748b', fontSize: 13, fontWeight: 500 } }}
            tick={{ fill: '#94a3b8', fontSize: 12 }}
            axisLine={{ stroke: '#e2e8f0' }}
            tickLine={{ stroke: '#e2e8f0' }}
          />
          <ZAxis type="number" dataKey="mencoes" range={[80, 500]} name="Volume" />
          <Tooltip content={<CustomTooltip dict={dict} />} cursor={{ strokeDasharray: '3 3', stroke: '#cbd5e1' }} />
          
          <ReferenceLine y={0} stroke="#cbd5e1" strokeWidth={2} strokeDasharray="4 4" />
          <ReferenceLine x={xReference} stroke="#cbd5e1" strokeWidth={2} strokeDasharray="4 4" />
          
          <Scatter
            name="Aspectos"
            data={clampedData}
            onClick={(data) => onSelectAspect(data as AggregatedAspect)}
            className="cursor-pointer transition-all duration-200"
          >
            {data.map((entry, index) => {
              const isSelected = selectedAspect?.aspecto === entry.aspecto;
              
              // Uso de uma escala divergente contínua baseada no valor do sentimento
              const fill = getSentimentColor(entry.sentimento_medio);

              return (
                <Cell
                  key={`cell-${index}`}
                  fill={fill}
                  opacity={isSelected ? 1 : 0.85}
                  stroke={isSelected ? "#0f172a" : "#ffffff"}
                  strokeWidth={isSelected ? 3 : 1.5}
                  className="hover:opacity-100 outline-none"
                  style={{ transition: 'all 0.3s ease' }}
                />
              );
            })}
          </Scatter>
        </ScatterChart>
      </ResponsiveContainer>

      {/* Legenda do Gráfico */}
      <div className="mt-6 pt-5 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-center gap-10 sm:gap-20 text-sm text-slate-600 transition-all duration-300">
        
        {/* Legenda de Cor (Intervalo Contínuo) */}
        <div className="flex flex-col items-center gap-2 group">
          <span className="font-semibold text-slate-700 group-hover:text-slate-900 transition-colors">
            {dict.LEGEND_COLOR_TITLE || "Cor (Sentimento)"}
          </span>
          <div className="flex flex-col items-center w-44">
            <div className="w-full h-3 rounded-full bg-gradient-to-r from-orange-500 via-slate-400 to-teal-500 shadow-inner border border-slate-200"></div>
            <div className="flex justify-between w-full mt-1.5 text-xs font-medium text-slate-500">
              <span className="hover:text-orange-600 transition-colors cursor-default">{dict.LEGEND_NEGATIVE || "Negativo"}</span>
              <span className="hover:text-teal-600 transition-colors cursor-default">{dict.LEGEND_POSITIVE || "Positivo"}</span>
            </div>
          </div>
        </div>

        {/* Legenda de Tamanho (Intervalo Contínuo) */}
        <div className="flex flex-col items-center gap-2 group">
          <span className="font-semibold text-slate-700 group-hover:text-slate-900 transition-colors">
            {dict.LEGEND_SIZE_TITLE || "Tamanho (Volume)"}
          </span>
          <div className="flex flex-col items-center w-36">
            <div className="flex items-center justify-between w-full h-3 px-1">
              <span className="w-1.5 h-1.5 rounded-full bg-slate-400 shadow-sm transition-transform hover:scale-125 cursor-default"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-slate-400 shadow-sm transition-transform hover:scale-125 cursor-default"></span>
              <span className="w-3.5 h-3.5 rounded-full bg-slate-400 shadow-sm transition-transform hover:scale-125 cursor-default"></span>
              <span className="w-5 h-5 rounded-full bg-slate-400 shadow-sm transition-transform hover:scale-125 cursor-default"></span>
            </div>
            <div className="flex justify-between w-full px-1 mt-1.5 text-xs font-medium text-slate-500">
              <span className="cursor-default hover:text-slate-700 transition-colors">{dict.LEGEND_MIN || "Mínimo"}</span>
              <span className="cursor-default hover:text-slate-700 transition-colors">{dict.LEGEND_MAX || "Máximo"}</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
