"use client";

import { useState } from "react";
import { AspectScatterplot } from "./AspectScatterplot";
import { AspectDetailsPanel } from "./AspectDetailsPanel";
import { QuadrantLegend } from "./QuadrantLegend";
import { AggregatedAspect } from "../utils/aggregateAspects";

interface DemoDashboardClientProps {
  aggregatedData: AggregatedAspect[];
  dict: any;
}

export const DemoDashboardClient: React.FC<DemoDashboardClientProps> = ({ aggregatedData, dict }) => {
  const [selectedAspect, setSelectedAspect] = useState<AggregatedAspect | null>(null);
  const [currentData, setCurrentData] = useState<AggregatedAspect[]>(aggregatedData);
  const [fileName, setFileName] = useState<string | null>(null);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setFileName(file.name);
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const json = JSON.parse(e.target?.result as string);
        if (Array.isArray(json)) {
          setCurrentData(json);
          setSelectedAspect(null);
        } else {
          alert(dict.INVALID_JSON_FORMAT || "O arquivo JSON não possui o formato esperado (Array de Aspectos).");
        }
      } catch (error) {
        alert(dict.ERROR_READING_JSON || "Erro ao ler o arquivo JSON.");
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="w-full flex flex-col gap-6">
      
      {/* Upload Component (Premium Aesthetic) */}
      <div className="flex flex-col sm:flex-row justify-between items-center bg-white p-5 rounded-2xl shadow-sm border border-slate-200 transition-all hover:shadow-md">
        <div className="mb-4 sm:mb-0">
          <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-indigo-600"><path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"></path><path d="M12 12v9"></path><path d="m16 16-4-4-4 4"></path></svg>
            {dict.UPLOAD_DATA_TITLE || "Importar Dados"}
          </h2>
          <div className="flex items-center gap-2 mt-1">
            <p className="text-sm text-slate-500 max-w-xl">
              {dict.UPLOAD_DATA_DESC || "Faça o upload do seu arquivo JSON para visualizar a própria análise."}
            </p>
            <div className="relative group flex items-center justify-center cursor-help">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-slate-400 hover:text-indigo-500 transition-colors"><circle cx="12" cy="12" r="10"></circle><path d="M12 16v-4"></path><path d="M12 8h.01"></path></svg>
              {/* Tooltip */}
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block w-64 p-3 bg-slate-800 text-xs text-green-400 rounded-lg shadow-xl z-10 text-left pointer-events-none">
                <pre className="whitespace-pre-wrap font-mono leading-relaxed">
                  {dict.JSON_FORMAT_TOOLTIP || "[\n  {\n    \"aspecto\": \"string\",\n    \"mencoes\": number,\n    \"sentimento_medio\": number (-1 a 1),\n    \"comentarios\": []\n  }\n]"}
                </pre>
                <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-slate-800"></div>
              </div>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-4">
          {fileName && (
            <span className="text-xs font-medium bg-indigo-50 text-indigo-700 px-3 py-1.5 rounded-full border border-indigo-100">
              {fileName}
            </span>
          )}
          <label className="cursor-pointer bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl font-medium text-sm transition-colors shadow-sm inline-flex items-center gap-2 active:scale-95">
            <span>{dict.LOAD_JSON || "Carregar JSON"}</span>
            <input type="file" accept=".json" className="hidden" onChange={handleFileUpload} />
          </label>
        </div>
      </div>

      {!currentData || currentData.length === 0 ? (
        <div className="bg-red-50 border border-red-200 text-red-700 p-6 rounded-xl flex flex-col items-center justify-center min-h-[300px]">
          <p className="font-bold text-lg mb-2">{dict.NO_DATA_RETURNED || "Nenhum dado retornado para a análise."}</p>
        </div>
      ) : (
        <>
          <QuadrantLegend dict={dict} />
          
          <div className="h-[800px] w-full">
            <AspectScatterplot 
              data={currentData} 
              onSelectAspect={setSelectedAspect} 
              selectedAspect={selectedAspect}
              dict={dict}
            />
          </div>
          
          {selectedAspect && (
            <div 
              className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200"
              onClick={() => setSelectedAspect(null)}
            >
              <div className="flex min-h-full items-center justify-center p-4 sm:p-6">
                <div 
                  className="relative w-full max-w-3xl flex flex-col animate-in zoom-in-95 duration-200"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="h-[75vh] min-h-[400px] max-h-[800px] w-full">
                    <AspectDetailsPanel 
                      aspect={selectedAspect} 
                      onClose={() => setSelectedAspect(null)} 
                      dict={dict}
                    />
                  </div>
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};
