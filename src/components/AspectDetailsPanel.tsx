"use client";


import { AggregatedAspect } from "../utils/aggregateAspects";
import { MessageSquare, ThumbsUp, ThumbsDown, Minus, X } from "lucide-react";

interface AspectDetailsPanelProps {
  aspect: AggregatedAspect | null;
  onClose?: () => void;
  dict: any;
}

export const AspectDetailsPanel: React.FC<AspectDetailsPanelProps> = ({ aspect, onClose, dict }) => {
  if (!aspect) {
    return (
      <div className="flex flex-col items-center justify-center h-full min-h-[400px] bg-slate-50 border rounded-lg p-6 text-center text-slate-500">
        <MessageSquare className="w-12 h-12 mb-4 text-slate-300" />
        <h3 className="text-lg font-semibold text-slate-700">{dict.NO_ASPECT_SELECTED}</h3>
        <p className="mt-2 text-sm">{dict.CLICK_TO_VIEW_DETAILS}</p>
      </div>
    );
  }

  const isPositive = aspect.sentimento_medio > 0;
  const isNeutral = aspect.sentimento_medio === 0;

  return (
    <div className="flex flex-col h-full bg-white border rounded-2xl shadow-xl overflow-hidden">
      <div className="p-6 border-b bg-slate-50 relative">
        {onClose && (
          <button 
            onClick={onClose}
            className="absolute top-5 right-5 p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-200 rounded-full transition-colors"
            aria-label="Fechar"
          >
            <X className="w-5 h-5" />
          </button>
        )}
        <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2 pr-10">
          {aspect.aspecto}
        </h2>
        <div className="flex items-center gap-4 mt-4">
          <div className="flex flex-col">
            <span className="text-xs text-slate-500 uppercase font-semibold">{dict.MENTIONS}</span>
            <span className="text-xl font-bold text-slate-700">{aspect.mencoes}</span>
          </div>
          <div className="w-px h-8 bg-slate-200"></div>
          <div className="flex flex-col">
            <span className="text-xs text-slate-500 uppercase font-semibold">{dict.OVERALL_SENTIMENT}</span>
            <div className="flex items-center gap-1">
              <span className={`text-xl font-bold ${isPositive ? "text-teal-600" : isNeutral ? "text-slate-600" : "text-orange-600"}`}>
                {aspect.sentimento_medio > 0 ? "+" : ""}{aspect.sentimento_medio.toFixed(2)}
              </span>
              {isPositive ? (
                <ThumbsUp className="w-5 h-5 text-teal-600" />
              ) : isNeutral ? (
                <Minus className="w-5 h-5 text-slate-600" />
              ) : (
                <ThumbsDown className="w-5 h-5 text-orange-600" />
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 p-6 overflow-y-auto bg-slate-50/50">
        <h3 className="text-sm font-bold text-slate-600 mb-4 uppercase tracking-wider">{dict.RELATED_COMMENTS}</h3>
        <div className="space-y-3">
          {aspect.comentarios.map((comment, index) => (
            <div key={index} className="bg-white p-4 rounded-md border border-slate-100 shadow-sm flex flex-col gap-2 transition-shadow hover:shadow-md">
              <p className="text-slate-700 text-sm leading-relaxed italic">&quot;{comment.texto_analisado}&quot;</p>
              <div className="flex items-center justify-between mt-1">
                <span className="text-xs text-slate-400">{dict.USER} {comment.usuario_id || dict.ANONYMOUS}</span>
                <div className={`px-2 py-1 rounded-full text-xs font-semibold ${
                  comment.polaridade === "Positivo" ? "bg-teal-100 text-teal-700" :
                  comment.polaridade === "Negativo" ? "bg-orange-100 text-orange-700" :
                  "bg-slate-100 text-slate-700"
                }`}>
                  {comment.polaridade} ({comment.sentimento_score.toFixed(2)})
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
