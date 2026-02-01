"use client";
import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white flex items-center justify-center px-6">
      <section className="max-w-5xl w-full grid md:grid-cols-2 gap-12 items-center animate-fade-in">
        {/* LEFT: TEXT */}
        <div className="space-y-6">
          {/* <span className="inline-block bg-blue-500/10 text-blue-400 px-4 py-1 rounded-full text-sm font-medium">
            Ya disponible
          </span> */}

          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            Gestiona tu negocio
            <span className="text-blue-400"> de forma inteligente</span>
          </h1>

          <p className="text-gray-300 text-lg max-w-xl">
            <span className="text-blue-400 font-bold">Cobranza Fácil </span> te
            ayuda a controlar clientes y cobros desde un solo lugar. Rápido,
            simple y pensado para crecer.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
            
              href="https://play.google.com/store/apps/details?id=com.cobra.negocio&pcampaignid=web_share"
              target="_blank"
              className="group inline-flex items-center justify-center gap-4 border color-white bg-black hover:bg-blue-600 text-white font-semibold px-6 py-4 rounded-full transition-all duration-300 transform hover:scale-108"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 512 512"
                fill="currentColor"
                className="h-6 w-6"
              >
                <path d="M99.617 8.057a50.191 50.191 0 00-38.815-6.713l230.932 230.933 74.846-74.846L99.617 8.057zM32.139 20.116c-6.441 8.563-10.148 19.077-10.148 30.199v411.358c0 11.123 3.708 21.636 10.148 30.199l235.877-235.877L32.139 20.116zM464.261 212.087l-67.266-37.637-81.544 81.544 81.548 81.548 67.273-37.64c16.117-9.03 25.738-25.442 25.738-43.908s-9.621-34.877-25.749-43.907zM291.733 279.711L60.815 510.629c3.786.891 7.639 1.371 11.492 1.371a50.275 50.275 0 0027.31-8.07l266.965-149.372-74.849-74.847z" />
              </svg>
              Descargar en Play Store
            </a>

            <span className="text-sm text-gray-400 self-center">
              Gratis · Android
            </span>
          </div>
        </div>

        {/* RIGHT: APP MOCKUP */}
        <div className="relative flex justify-center">
          <div className="absolute inset-0 bg-blue-500/20 blur-3xl rounded-full" />

          <div className="relative bg-gray-900 border border-white/10 rounded-3xl  shadow-2xl animate-float">
            <Image
              src="/app.jpg"
              alt="Vista previa de la aplicación"
              width={500}
              height={800}
              className="rounded-2xl"
              priority
            />
          </div>
        </div>
      </section>

      {/* Animations */}
      <style jsx>{`
        .animate-fade-in {
          animation: fadeIn 1s ease-out forwards;
        }

        .animate-float {
          animation: float 4s ease-in-out infinite;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes float {
          0%,
          100% {
            transform: translateY(6px);
          }
          50% {
            transform: translateY(-12px);
          }
        }
      `}</style>
    </main>
  );
}
