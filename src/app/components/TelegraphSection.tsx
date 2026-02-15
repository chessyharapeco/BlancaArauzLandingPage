import { Radio, Zap, Target } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function TelegraphSection() {
  return (
    <section className="py-24 bg-stone-50">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
          {/* Image side */}
          <div className="relative order-2 lg:order-1">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1670234196024-7437f887bf3a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aW50YWdlJTIwbW9yc2UlMjBjb2RlJTIwdGVsZWdyYXBoJTIwZXF1aXBtZW50fGVufDF8fHx8MTc3MTE3MzAyN3ww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Equipo de telégrafo vintage"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-amber-900/40 to-transparent" />
            </div>
            {/* Decorative accent */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-red-800 rounded-full opacity-20 blur-3xl" />
          </div>

          {/* Content side */}
          <div className="space-y-8 order-1 lg:order-2">
            <div>
              <span className="text-red-700 font-semibold text-sm tracking-widest uppercase">
                El Arma de la Inteligencia
              </span>
              <h2 className="text-4xl md:text-5xl font-bold text-stone-900 mt-2">
                La Telegrafista
              </h2>
            </div>

            <p className="text-lg text-stone-700 leading-relaxed">
              Desde los 10 años, Blanca Stella Aráuz Pineda dominó el Código Morse con una 
              precisión excepcional. Su habilidad técnica se convirtió en el arma más poderosa 
              del Ejército Defensor de la Soberanía Nacional de Nicaragua (EDSNN).
            </p>

            <div className="space-y-6">
              <div className="flex gap-4 items-start">
                <div className="shrink-0 w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center">
                  <Radio className="w-6 h-6 text-amber-800" />
                </div>
                <div>
                  <h3 className="font-semibold text-stone-900 mb-1">Interceptación de Mensajes</h3>
                  <p className="text-stone-600">
                    Captaba y descifraba comunicaciones enemigas, proporcionando inteligencia 
                    crucial para las operaciones militares.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="shrink-0 w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center">
                  <Zap className="w-6 h-6 text-amber-800" />
                </div>
                <div>
                  <h3 className="font-semibold text-stone-900 mb-1">Guerra de Información</h3>
                  <p className="text-stone-600">
                    Enviaba desinformación estratégica que confundía y desmoralizaba a las 
                    fuerzas ocupantes.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="shrink-0 w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center">
                  <Target className="w-6 h-6 text-amber-800" />
                </div>
                <div>
                  <h3 className="font-semibold text-stone-900 mb-1">Coordinación Táctica</h3>
                  <p className="text-stone-600">
                    Coordinaba estrategias militares complejas desde su mesa de telégrafo, 
                    conectando los diferentes frentes de batalla.
                  </p>
                </div>
              </div>
            </div>

            {/* Quote box */}
            <div className="bg-gradient-to-br from-red-900 to-red-800 text-white p-6 rounded-xl shadow-lg border-l-4 border-amber-400">
              <p className="text-lg italic leading-relaxed">
                "Ella le ocasionó más bajas al enemigo que cualquiera de mis fusiles."
              </p>
              <p className="text-sm mt-3 text-amber-200">
                — General Augusto César Sandino
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
