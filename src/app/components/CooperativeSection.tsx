import { Users, Sprout, TrendingUp } from "lucide-react";

export function CooperativeSection() {
  return (
    <section className="py-24 bg-amber-50">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16 space-y-4">
            <span className="text-amber-800 font-semibold text-sm tracking-widest uppercase">
              Visión de Futuro
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-stone-900">
              Visión Social y Cooperativismo
            </h2>
            <p className="text-xl text-stone-600 max-w-3xl mx-auto mt-4">
              Más allá de su rol militar, Blanca Aráuz fue una visionaria social que 
              sentó las bases del cooperativismo agrícola en Nicaragua
            </p>
          </div>

          {/* Main content card */}
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-stone-200">
            <div className="grid md:grid-cols-2">
              {/* Left side - Info */}
              <div className="p-8 md:p-12 space-y-6">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-100 rounded-full border border-amber-300">
                  <Sprout className="w-4 h-4 text-amber-800" />
                  <span className="text-sm font-semibold text-amber-900">
                    Primera Gerente
                  </span>
                </div>

                <h3 className="text-3xl font-bold text-stone-900">
                  Cooperativa Agrícola del Río Coco
                </h3>

                <p className="text-lg text-stone-600 leading-relaxed">
                  En Wiwilí, Blanca Aráuz asumió el liderazgo de la primera cooperativa 
                  agrícola del Río Coco, una iniciativa revolucionaria para su época. 
                  Este proyecto buscaba proporcionar sustento y dignidad a los excombatientes 
                  que habían luchado por la soberanía nacional.
                </p>

                <p className="text-lg text-stone-600 leading-relaxed">
                  Su visión no se limitaba a la victoria militar, sino que se extendía 
                  hacia la construcción de una sociedad más justa y equitativa, donde la 
                  autogestión colectiva permitiera a las comunidades prosperar con autonomía.
                </p>
              </div>

              {/* Right side - Features */}
              <div className="bg-gradient-to-br from-amber-600 to-red-700 p-8 md:p-12 text-white space-y-6">
                <h4 className="text-2xl font-bold mb-8">
                  Modelo de Autogestión Colectiva
                </h4>

                <div className="space-y-6">
                  <div className="flex gap-4 items-start">
                    <div className="shrink-0 w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center backdrop-blur-sm">
                      <Users className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h5 className="font-semibold text-lg mb-1">Inclusión Social</h5>
                      <p className="text-amber-50">
                        Integración de excombatientes y sus familias en un proyecto 
                        productivo compartido.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4 items-start">
                    <div className="shrink-0 w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center backdrop-blur-sm">
                      <Sprout className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h5 className="font-semibold text-lg mb-1">Desarrollo Agrícola</h5>
                      <p className="text-amber-50">
                        Producción colectiva basada en la tierra y el trabajo cooperativo 
                        de la región del Río Coco.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4 items-start">
                    <div className="shrink-0 w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center backdrop-blur-sm">
                      <TrendingUp className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h5 className="font-semibold text-lg mb-1">Empoderamiento Económico</h5>
                      <p className="text-amber-50">
                        Promoción de la autonomía económica y la dignidad del trabajo 
                        colectivo frente a la explotación.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Legacy note */}
          <div className="mt-12 text-center">
            <p className="text-lg text-stone-700 italic max-w-3xl mx-auto">
              Este legado cooperativista sentó precedentes importantes para el desarrollo 
              de modelos de economía solidaria en Nicaragua, demostrando que la lucha por 
              la soberanía también incluía la justicia económica y social.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
