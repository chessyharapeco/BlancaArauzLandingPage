import { Heart, Shield, Handshake } from "lucide-react";

export function PeaceSection() {
  return (
    <section className="py-24 bg-gradient-to-b from-stone-900 to-neutral-900 text-white">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16 space-y-4">
            <span className="text-amber-400 font-semibold text-sm tracking-widest uppercase">
              1933 - Hito Histórico
            </span>
            <h2 className="text-4xl md:text-5xl font-bold">
              Pilar de la Paz y la Soberanía
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-transparent via-amber-500 to-transparent mx-auto mt-4" />
          </div>

          {/* Main content */}
          <div className="space-y-12">
            {/* Story */}
            <div className="bg-stone-800/50 backdrop-blur-sm rounded-2xl p-8 md:p-12 border border-stone-700">
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="shrink-0 w-16 h-16 bg-amber-900/30 rounded-full flex items-center justify-center border-2 border-amber-600/50">
                    <Handshake className="w-8 h-8 text-amber-400" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-semibold text-amber-200 mb-4">
                      Intermediaria de Paz
                    </h3>
                    <p className="text-lg text-stone-300 leading-relaxed">
                      En 1933, Blanca Aráuz asumió uno de los roles más trascendentales de su vida: 
                      servir como intermediaria de paz entre el General Sandino y el gobierno nicaragüense. 
                      Su valentía y compromiso con la soberanía nacional fueron inquebrantables.
                    </p>
                  </div>
                </div>

                <div className="pl-0 md:pl-20 space-y-4 text-stone-300">
                  <p className="text-lg leading-relaxed">
                    Estando embarazada, se trasladó desde los campamentos guerrilleros en las montañas 
                    de Las Segovias hasta San Rafael del Norte, llevando consigo las instrucciones de 
                    paz del General Sandino. Su travesía, realizada en condiciones extremadamente 
                    difíciles, demostró su inquebrantable dedicación a la causa de la libertad.
                  </p>

                  <p className="text-lg leading-relaxed">
                    Este acto de valentía personal y sacrificio político la convirtió en un símbolo 
                    viviente de la paz y la reconciliación nacional. Su papel fue fundamental para 
                    el proceso de negociación que buscaba poner fin al conflicto armado.
                  </p>
                </div>
              </div>
            </div>

            {/* Values grid */}
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-stone-800/30 backdrop-blur-sm rounded-xl p-6 border border-stone-700/50 hover:border-amber-600/50 transition-colors">
                <div className="w-12 h-12 bg-red-900/30 rounded-lg flex items-center justify-center mb-4">
                  <Heart className="w-6 h-6 text-red-400" />
                </div>
                <h4 className="text-xl font-semibold text-amber-200 mb-2">Valentía</h4>
                <p className="text-stone-400">
                  Arriesgó su vida y la de su hijo nonato por la causa de la paz nacional.
                </p>
              </div>

              <div className="bg-stone-800/30 backdrop-blur-sm rounded-xl p-6 border border-stone-700/50 hover:border-amber-600/50 transition-colors">
                <div className="w-12 h-12 bg-red-900/30 rounded-lg flex items-center justify-center mb-4">
                  <Shield className="w-6 h-6 text-red-400" />
                </div>
                <h4 className="text-xl font-semibold text-amber-200 mb-2">Sacrificio</h4>
                <p className="text-stone-400">
                  Puso los intereses de la patria por encima de su seguridad personal.
                </p>
              </div>

              <div className="bg-stone-800/30 backdrop-blur-sm rounded-xl p-6 border border-stone-700/50 hover:border-amber-600/50 transition-colors">
                <div className="w-12 h-12 bg-red-900/30 rounded-lg flex items-center justify-center mb-4">
                  <Handshake className="w-6 h-6 text-red-400" />
                </div>
                <h4 className="text-xl font-semibold text-amber-200 mb-2">Reconciliación</h4>
                <p className="text-stone-400">
                  Trabajó incansablemente por la unidad y la paz de Nicaragua.
                </p>
              </div>
            </div>

            {/* Martyr badge */}
            <div className="text-center">
              <div className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-red-900/40 to-amber-900/40 rounded-full border border-amber-600/30 backdrop-blur-sm">
                <span className="text-amber-300 text-lg font-semibold">
                  Mártir de la Paz
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
