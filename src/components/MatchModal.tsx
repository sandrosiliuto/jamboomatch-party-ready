'use client'

import { useEffect } from 'react'
import confetti from 'canvas-confetti'

interface MatchedUser {
  id: string
  name: string
  photo_url: string | null
  phone: string
}

export default function MatchModal({
  matchedUser,
  onClose,
}: {
  matchedUser: MatchedUser
  onClose: () => void
}) {
  useEffect(() => {
    const end = Date.now() + 2500
    const colors = ['#e8deb5', '#5aad2e', '#00e5ff', '#ffdd00', '#ffffff']
    const frame = () => {
      confetti({ particleCount: 5, angle: 60, spread: 55, origin: { x: 0 }, colors })
      confetti({ particleCount: 5, angle: 120, spread: 55, origin: { x: 1 }, colors })
      if (Date.now() < end) requestAnimationFrame(frame)
    }
    frame()
  }, [])

  const cleanPhone = matchedUser.phone.replace(/[\s\-()]/g, '')
  const waUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(
    `¡Hola ${matchedUser.name}! Hemos hecho match en JAMBOOmatch 🌿🎉 ¿Charlamos?`,
  )}`

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md px-4">
      <div
        className="w-full max-w-sm rounded-3xl p-8 text-center space-y-5"
        style={{
          background: 'linear-gradient(145deg, #0a0f08, #0d1a0a)',
          border: '1px solid rgba(232,222,181,0.2)',
          boxShadow: '0 0 60px rgba(232,222,181,0.08), 0 0 40px rgba(93,173,46,0.05)',
        }}
      >
        <div className="text-5xl animate-bounce">🌿</div>

        <h1
          className="text-4xl font-black"
          style={{
            background: 'linear-gradient(135deg, #e8deb5, #5aad2e)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          ¡Match!
        </h1>

        <div className="flex justify-center">
          {matchedUser.photo_url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={matchedUser.photo_url}
              alt={matchedUser.name}
              className="w-28 h-28 rounded-full object-cover border-4"
              style={{ borderColor: '#e8deb5', boxShadow: '0 0 20px rgba(232,222,181,0.3)' }}
            />
          ) : (
            <div
              className="w-28 h-28 rounded-full flex items-center justify-center text-5xl font-black border-4"
              style={{
                background: 'linear-gradient(135deg, rgba(232,222,181,0.15), rgba(93,173,46,0.15))',
                borderColor: '#e8deb5',
                color: '#e8deb5',
              }}
            >
              {matchedUser.name.charAt(0).toUpperCase()}
            </div>
          )}
        </div>

        <p className="text-lg text-white">
          ¡A ti y a{' '}
          <span className="font-black" style={{ color: '#e8deb5' }}>
            {matchedUser.name}
          </span>{' '}
          os gustáis! 💚
        </p>

        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 w-full py-4 rounded-2xl font-black text-white text-lg transition hover:opacity-90 hover:scale-105 active:scale-95"
          style={{ background: '#25D366', boxShadow: '0 4px 20px rgba(37,211,102,0.3)' }}
        >
          💬 Chatear por WhatsApp
        </a>

        <button
          onClick={onClose}
          className="text-sm text-[#c4b78a]/50 hover:text-[#e8deb5] transition"
        >
          Seguir conociendo gente 🌿→
        </button>
      </div>
    </div>
  )
}
