import RegisterForm from '@/components/RegisterForm'
import JungleBackground from '@/components/JungleBackground'
import Sunburst from '@/components/Sunburst'

export const dynamic = 'force-dynamic'

export default function HomePage() {
  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center p-4 overflow-hidden">
      <JungleBackground />

      {/* Sunburst superior */}
      <Sunburst position="top" />

      {/* Contenido principal */}
      <div className="relative z-10 w-full flex flex-col items-center">
        {/* LOGO — Replicando el estilo de la imagen */}
        <div className="mb-10 text-center animate-fade-in-up">
          {/* Icono de llama */}
          <div className="flex items-center justify-center gap-3 mb-1">
            <svg
              className="animate-flame"
              width="42"
              height="52"
              viewBox="0 0 24 32"
              fill="#e8deb5"
            >
              <path d="M12 0C12 0 4 8 4 16c0 4.4 3.6 8 8 8s8-3.6 8-8C20 8 12 0 12 0zm0 22c-3.3 0-6-2.7-6-6 0-4.5 4-9.5 6-12 2 2.5 6 7.5 6 12 0 3.3-2.7 6-6 6z" />
              <path d="M12 10c-1.5 2-3.5 4.5-3.5 7 0 2 1.5 3.5 3.5 3.5s3.5-1.5 3.5-3.5c0-2.5-2-5-3.5-7z" fillOpacity="0.5" />
            </svg>
            <div>
              <h1 className="logo-jamboo text-5xl sm:text-6xl leading-none">
                JAMBOO
              </h1>
              <p className="logo-match text-2xl sm:text-3xl -mt-1">
                MATCH
              </p>
            </div>
          </div>

          {/* Subtítulo */}
          <p className="text-[#c4b78a]/60 mt-4 text-sm tracking-[0.3em] uppercase">
            La noche es tuya
          </p>
        </div>

        {/* Formulario de registro */}
        <div className="animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          <RegisterForm />
        </div>

        <p className="mt-8 text-xs text-[#c4b78a]/30 text-center max-w-xs animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
          Tus datos solo se usan esta noche y se eliminan al terminar el evento.
        </p>
      </div>

      {/* Sunburst inferior */}
      <Sunburst position="bottom" />
    </main>
  )
}
