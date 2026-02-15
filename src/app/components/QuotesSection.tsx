import { Quote } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function QuotesSection() {
  return (
    <section className="py-24 bg-stone-900 text-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-96 h-96 bg-amber-600 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-red-600 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16 space-y-4">
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 bg-amber-900/30 rounded-full flex items-center justify-center border-2 border-amber-600/50">
                <Quote className="w-8 h-8 text-amber-400" />
              </div>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold">
              Palabras que Trascendieron el Tiempo
            </h2>
            <p className="text-xl text-stone-400">
              El testimonio de un amor que superó lo personal para abrazar lo colectivo
            </p>
          </div>

          {/* Main quote card */}
          <div className="bg-gradient-to-br from-stone-800 to-stone-900 rounded-2xl p-8 md:p-12 border border-amber-600/30 shadow-2xl mb-12">
            <div className="space-y-8">
              <div className="flex justify-center">
                <Quote className="w-16 h-16 text-amber-500/20" />
              </div>

              <blockquote className="text-2xl md:text-3xl lg:text-4xl text-center leading-relaxed text-stone-100 font-serif italic">
                "El amor a mi patria lo he puesto sobre todos los amores y tú debes 
                convencerte que para ser feliz conmigo, es menester que el sol de la 
                libertad brille en nuestras frentes."
              </blockquote>

              <div className="text-center space-y-2">
                <p className="text-xl font-semibold text-amber-400">
                  General Augusto César Sandino
                </p>
                <p className="text-stone-400">
                  Carta a Blanca Stella Aráuz Pineda
                </p>
              </div>
            </div>
          </div>

          {/* Additional context */}
          <div className="grid md:grid-cols-2 gap-8">
            {/* Left card */}
            <div className="bg-stone-800/50 backdrop-blur-sm rounded-xl p-6 border border-stone-700">
              <h3 className="text-xl font-semibold text-amber-300 mb-4">
                Un Amor Revolucionario
              </h3>
              <p className="text-stone-300 leading-relaxed">
                Estas palabras definieron la relación entre Sandino y Blanca: un compromiso 
                donde el amor personal se entrelazaba indisolublemente con el amor a la patria. 
                Para ambos, la felicidad individual solo era posible en el marco de una 
                Nicaragua libre y soberana.
              </p>
            </div>

            {/* Right card */}
            <div className="bg-stone-800/50 backdrop-blur-sm rounded-xl p-6 border border-stone-700">
              <h3 className="text-xl font-semibold text-amber-300 mb-4">
                Legado de Dignidad
              </h3>
              <p className="text-stone-300 leading-relaxed">
                Esta filosofía de vida guió cada una de las acciones de Blanca Aráuz. 
                Su decisión de participar activamente en la lucha por la soberanía no fue 
                una obligación impuesta, sino una convicción profunda que nació de su propio 
                compromiso con la libertad de su pueblo.
              </p>
            </div>
          </div>

          {/* Pine flower image section */}
          <div className="mt-16 text-center">
            <div className="inline-block">
              <div className="relative">
                <div className="w-32 h-32 mx-auto rounded-full overflow-hidden border-4 border-amber-600/30 shadow-xl">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1621794144746-80d56b235c7b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aGl0ZSUyMHBpbmUlMjBmbG93ZXIlMjBuYXR1cmV8ZW58MXx8fHwxNzcxMTczMDI4fDA&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="Flor de Pino"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -inset-4 bg-amber-600/20 rounded-full blur-2xl -z-10" />
              </div>
              <p className="text-amber-400 font-semibold mt-4 text-lg">
                La Flor de Pino
              </p>
              <p className="text-stone-400 text-sm">
                Símbolo de pureza y resistencia
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
