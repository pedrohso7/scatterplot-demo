
import { ArrowUpRight, AlertTriangle, Lightbulb, Search, ArrowRight, ArrowUp } from 'lucide-react';

export const QuadrantLegend = ({ dict }: { dict: any }) => {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6 md:p-8 overflow-hidden">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
        <div>
          <h3 className="text-xl font-bold text-slate-800">
            {dict.QUADRANT_GUIDE_TITLE}
          </h3>
          <p className="text-slate-500 text-sm mt-1">
            {dict.QUADRANT_GUIDE_DESC}
          </p>
        </div>
        <div className="flex gap-4 text-xs font-semibold text-slate-400">
          <span className="flex items-center gap-1 bg-slate-50 px-2 py-1 rounded"><ArrowRight className="w-4 h-4" /> {dict.AXIS_X_FREQ}</span>
          <span className="flex items-center gap-1 bg-slate-50 px-2 py-1 rounded"><ArrowUp className="w-4 h-4" /> {dict.AXIS_Y_SENTIMENT}</span>
        </div>
      </div>

      <div className="relative max-w-5xl mx-auto">
        {/* Eixos visuais (Apenas para telas médias+) */}
        <div className="hidden md:block absolute inset-0 pointer-events-none z-0">
          {/* Eixo X (Horizontal) */}
          <div className="absolute top-1/2 left-0 right-0 border-t-2 border-dashed border-slate-200 -translate-y-1/2"></div>
          {/* Eixo Y (Vertical) */}
          <div className="absolute left-1/2 top-0 bottom-0 border-l-2 border-dashed border-slate-200 -translate-x-1/2"></div>
          
          {/* Etiquetas dos eixos */}
          <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-4 text-[10px] uppercase font-bold text-teal-600 bg-white px-2">{dict.LABEL_POS_SENTIMENT}</div>
          <div className="absolute left-1/2 bottom-0 -translate-x-1/2 translate-y-4 text-[10px] uppercase font-bold text-orange-600 bg-white px-2">{dict.LABEL_NEG_SENTIMENT}</div>
          <div className="absolute top-1/2 left-0 -translate-y-1/2 -translate-x-10 text-[10px] uppercase font-bold text-slate-400 bg-white py-2 -rotate-90">{dict.LABEL_LOW_FREQ}</div>
          <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-10 text-[10px] uppercase font-bold text-slate-400 bg-white py-2 rotate-90">{dict.LABEL_HIGH_FREQ}</div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 relative z-10 md:p-6">
          
          {/* Top Left */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 rounded-2xl bg-white border border-teal-100 hover:border-teal-300 shadow-sm hover:shadow-md transition-all group">
            <div className="p-3 bg-teal-50 text-teal-600 rounded-xl group-hover:scale-110 transition-transform">
              <Search className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-slate-800 text-lg flex items-center gap-2">
                {dict.QUADRANT_TOP_LEFT_TITLE}
              </h4>
              <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-teal-600 bg-teal-50 px-2 py-1 rounded-md mb-2">{dict.QUADRANT_TOP_LEFT_BADGE}</span>
              <p className="text-sm text-slate-600 leading-relaxed">
                {dict.QUADRANT_TOP_LEFT_DESC}
              </p>
            </div>
          </div>

          {/* Top Right */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 rounded-2xl bg-teal-50/50 border-2 border-teal-200 hover:border-teal-400 shadow-md transition-all group">
            <div className="p-3 bg-teal-500 text-white rounded-xl shadow-sm group-hover:scale-110 transition-transform">
              <ArrowUpRight className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-teal-950 text-lg flex items-center gap-2">
                {dict.QUADRANT_TOP_RIGHT_TITLE}
              </h4>
              <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-teal-700 bg-teal-200/50 px-2 py-1 rounded-md mb-2">{dict.QUADRANT_TOP_RIGHT_BADGE}</span>
              <p className="text-sm text-teal-900/90 leading-relaxed">
                {dict.QUADRANT_TOP_RIGHT_DESC}
              </p>
            </div>
          </div>

          {/* Bottom Left */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 rounded-2xl bg-white border border-orange-100 hover:border-orange-300 shadow-sm hover:shadow-md transition-all group">
            <div className="p-3 bg-orange-50 text-orange-500 rounded-xl group-hover:scale-110 transition-transform">
              <Lightbulb className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-slate-800 text-lg flex items-center gap-2">
                {dict.QUADRANT_BOTTOM_LEFT_TITLE}
              </h4>
              <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-orange-600 bg-orange-50 px-2 py-1 rounded-md mb-2">{dict.QUADRANT_BOTTOM_LEFT_BADGE}</span>
              <p className="text-sm text-slate-600 leading-relaxed">
                {dict.QUADRANT_BOTTOM_LEFT_DESC}
              </p>
            </div>
          </div>

          {/* Bottom Right */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-5 rounded-2xl bg-orange-50/50 border-2 border-orange-300 hover:border-orange-500 shadow-md transition-all group">
            <div className="p-3 bg-orange-500 text-white rounded-xl shadow-sm group-hover:scale-110 transition-transform">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-orange-950 text-lg flex items-center gap-2">
                {dict.QUADRANT_BOTTOM_RIGHT_TITLE}
              </h4>
              <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-orange-800 bg-orange-200/60 px-2 py-1 rounded-md mb-2">{dict.QUADRANT_BOTTOM_RIGHT_BADGE}</span>
              <p className="text-sm text-orange-900/90 leading-relaxed">
                {dict.QUADRANT_BOTTOM_RIGHT_DESC}
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
