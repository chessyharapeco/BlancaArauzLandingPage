import { ImageWithFallback } from "./figma/ImageWithFallback";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-amber-900 via-stone-800 to-neutral-900">
      {/* Background image with overlay */}
      <div className="absolute inset-0 z-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1590856028965-5683c4b48ad0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuaWNhcmFndWElMjBtb3VudGFpbnMlMjBzZWdvdmlhcyUyMGxhbmRzY2FwZXxlbnwxfHx8fDE3NzExNzMwMjd8MA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Montañas de Las Segovias"
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-20 text-center">
        <div className="max-w-5xl mx-auto space-y-8">
          {/* Badge */}
          <div className="flex justify-center">
            <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-red-900/30 border border-red-700/50 backdrop-blur-sm">
              <span className="text-red-300 text-sm tracking-widest uppercase">1909 - 1933</span>
            </div>
          </div>

          {/* Main title */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-tight">
            Blanca Aráuz
          </h1>
          
          <h2 className="text-2xl md:text-4xl lg:text-5xl text-amber-200 font-semibold">
            Madre de la Patria y Símbolo de Paz
          </h2>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl lg:text-3xl text-stone-200 max-w-4xl mx-auto leading-relaxed px-4">
            La telegrafista de San Rafael del Norte que desafió imperios y tejió los hilos de la soberanía nicaragüense
          </p>

          {/* Decorative element */}
          <div className="pt-8">
            <div className="w-24 h-1 bg-gradient-to-r from-transparent via-amber-500 to-transparent mx-auto" />
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <div className="w-6 h-10 border-2 border-amber-400/50 rounded-full flex items-start justify-center p-2">
          <div className="w-1.5 h-3 bg-amber-400 rounded-full" />
        </div>
      </div>
    </section>
  );
}
