import { Calendar, MapPin, Heart, Baby } from "lucide-react";

export function BiographySection() {
  const timelineEvents = [
    {
      year: "1909",
      title: "Nacimiento",
      location: "Jinotega, Nicaragua",
      description: "Nace Blanca Stella Aráuz Pineda en el seno de una familia nicaragüense.",
      icon: MapPin,
    },
    {
      year: "1919",
      title: "Dominio del Código Morse",
      location: "San Rafael del Norte",
      description: "A los 10 años ya domina el telégrafo y el Código Morse con maestría excepcional.",
      icon: Calendar,
    },
    {
      year: "18 de mayo, 1927",
      title: "Matrimonio con Sandino",
      location: "El Chipote, Las Segovias",
      description: "Contrae matrimonio con el General Augusto César Sandino en las montañas de Las Segovias.",
      icon: Heart,
    },
    {
      year: "1927-1933",
      title: "Lucha por la Soberanía",
      location: "Nicaragua",
      description: "Participa activamente en el EDSNN como telegrafista principal y estratega de inteligencia.",
      icon: Calendar,
    },
    {
      year: "1933",
      title: "Intermediaria de Paz",
      location: "San Rafael del Norte",
      description: "Desempeña un rol crucial en las negociaciones de paz, estando embarazada.",
      icon: Heart,
    },
    {
      year: "2 de junio, 1933",
      title: "Trascendencia",
      location: "Nicaragua",
      description: "Fallece tras dar a luz a su única hija, Blanca Segovia Sandino Aráuz, a los 24 años.",
      icon: Baby,
    },
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-stone-50 to-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16 space-y-4">
            <span className="text-red-700 font-semibold text-sm tracking-widest uppercase">
              Una Vida de Servicio
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-stone-900">
              Vida y Trascendencia
            </h2>
            <p className="text-xl text-stone-600 max-w-3xl mx-auto">
              24 años que transformaron la historia de Nicaragua
            </p>
          </div>

          {/* Timeline */}
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-amber-400 via-red-600 to-amber-400" />

            {/* Timeline events */}
            <div className="space-y-12">
              {timelineEvents.map((event, index) => {
                const Icon = event.icon;
                const isLeft = index % 2 === 0;

                return (
                  <div
                    key={index}
                    className={`relative flex items-center ${
                      isLeft ? "md:flex-row" : "md:flex-row-reverse"
                    } flex-row`}
                  >
                    {/* Content card */}
                    <div className={`flex-1 ${isLeft ? "md:pr-12" : "md:pl-12"} pl-20 md:pl-0`}>
                      <div
                        className={`bg-white rounded-xl p-6 shadow-lg border border-stone-200 hover:shadow-xl transition-shadow ${
                          isLeft ? "md:text-right" : "md:text-left"
                        }`}
                      >
                        <div className="flex items-center gap-2 mb-2 md:justify-start justify-start">
                          <span className="inline-block px-3 py-1 bg-amber-100 text-amber-800 rounded-full text-sm font-semibold">
                            {event.year}
                          </span>
                        </div>
                        <h3 className="text-2xl font-bold text-stone-900 mb-2">
                          {event.title}
                        </h3>
                        <p className="text-sm text-red-700 font-semibold mb-3">
                          {event.location}
                        </p>
                        <p className="text-stone-600 leading-relaxed">
                          {event.description}
                        </p>
                      </div>
                    </div>

                    {/* Center dot */}
                    <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 -translate-x-1/2 z-10">
                      <div className="w-16 h-16 bg-gradient-to-br from-amber-500 to-red-600 rounded-full flex items-center justify-center shadow-lg border-4 border-white">
                        <Icon className="w-7 h-7 text-white" />
                      </div>
                    </div>

                    {/* Spacer for the other side on desktop */}
                    <div className="hidden md:block flex-1" />
                  </div>
                );
              })}
            </div>
          </div>

          {/* Final tribute */}
          <div className="mt-20 text-center">
            <div className="max-w-3xl mx-auto bg-gradient-to-br from-red-900 to-amber-900 rounded-2xl p-8 md:p-12 text-white shadow-2xl">
              <h3 className="text-3xl font-bold mb-4">
                Su Legado Perdura
              </h3>
              <p className="text-xl text-amber-100 leading-relaxed mb-6">
                Aunque su vida fue breve, el impacto de Blanca Stella Aráuz Pineda 
                en la historia de Nicaragua es eterno. Su valentía, inteligencia y 
                sacrificio continúan inspirando a las generaciones que luchan por 
                la justicia, la soberanía y la paz.
              </p>
              <div className="inline-flex items-center gap-2 px-6 py-3 bg-white/20 rounded-full backdrop-blur-sm border border-white/30">
                <span className="text-lg font-semibold text-amber-200">
                  1909 - 1933 • Por Siempre en la Memoria Nacional
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
