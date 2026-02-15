import { Award, ExternalLink, Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-stone-950 text-white">
      {/* Main footer content */}
      <div className="border-t border-stone-800">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-6xl mx-auto">
            {/* Recognition section */}
            <div className="text-center mb-12">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-amber-900/30 rounded-full border-2 border-amber-600/50 mb-6">
                <Award className="w-10 h-10 text-amber-400" />
              </div>
              <h3 className="text-3xl font-bold mb-4 text-amber-200">
                Reconocimiento Nacional
              </h3>
              <p className="text-xl text-stone-300 max-w-3xl mx-auto leading-relaxed">
                El Cuerpo de Transmisiones del Ejército de Nicaragua lleva con orgullo
                el nombre de <span className="font-semibold text-amber-400">'Blanca Aráuz Pineda'</span>,
                honrando su legado como pionera en las comunicaciones militares y su
                contribución invaluable a la soberanía nacional.
              </p>
            </div>

            {/* Divider */}
            <div className="w-full h-px bg-gradient-to-r from-transparent via-stone-700 to-transparent my-12" />

            {/* CTA Section */}
            <div className="bg-gradient-to-r from-red-900/30 to-amber-900/30 rounded-2xl p-8 md:p-12 border border-amber-600/30 backdrop-blur-sm">
              <div className="text-center space-y-6">
                <h4 className="text-2xl md:text-3xl font-bold text-amber-200">
                  Conoce Más Sobre el Legado de la Flor de Pino
                </h4>
                <p className="text-lg text-stone-300 max-w-2xl mx-auto">
                  Explora la Casa Histórica en San Rafael del Norte, que sirvió como
                  Cuartel General y oficina telegráfica durante la lucha por la soberanía.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
                  <button
                    className="inline-flex items-center gap-2 px-8 py-4 bg-amber-600 hover:bg-amber-700 text-white rounded-lg font-semibold transition-colors shadow-lg"
                    onClick={() =>
                      window.location.href =
                      "https://www.el19digital.com/articulos/ver/148541-casa-museo-blanca-arauz-un-lugar-con-historia-y-legado-patriotico"
                    }
                  >
                    <span>Visita la Casa Histórica</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Values section */}
            <div className="mt-12 grid md:grid-cols-4 gap-6 text-center">
              <div className="space-y-2">
                <div className="text-amber-400 font-semibold text-lg">Patriotismo</div>
                <p className="text-sm text-stone-400">Amor inquebrantable a la patria</p>
              </div>
              <div className="space-y-2">
                <div className="text-amber-400 font-semibold text-lg">Anti-intervencionismo</div>
                <p className="text-sm text-stone-400">Defensa de la soberanía nacional</p>
              </div>
              <div className="space-y-2">
                <div className="text-amber-400 font-semibold text-lg">Unidad Nacional</div>
                <p className="text-sm text-stone-400">Cohesión del pueblo nicaragüense</p>
              </div>
              <div className="space-y-2">
                <div className="text-amber-400 font-semibold text-lg">Reconciliación</div>
                <p className="text-sm text-stone-400">Paz y concordia para Nicaragua</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-stone-800 py-6">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-stone-400">
            <p>
              © 2026 - Sitio Conmemorativo de Blanca Stella Aráuz Pineda
            </p>
            <div className="flex items-center gap-2">
              <span>Hecho con</span>
              <Heart className="w-4 h-4 text-red-500 fill-red-500" />
              <span>para Nicaragua</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
