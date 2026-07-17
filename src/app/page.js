'use client'

import { useSession, signIn, signOut } from 'next-auth/react'
import Link from 'next/link'

export default function Home() {
  const { data: session } = useSession()

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="bg-white p-8 rounded-xl shadow-lg max-w-lg w-full text-center">
        <h1 className="text-3xl font-bold text-blue-800 mb-4">
          Simulador Prueba Senescyt
        </h1>
        <p className="text-gray-600 mb-6">
          Este simulador consta de 40 preguntas aleatorias de Razonamiento
          Lógico, Verbal y Abstracto. Tienes exactamente 60 minutos para
          completarlo.
        </p>

        {session ? (
          <div className="space-y-4">
            <div className="bg-blue-50 p-4 rounded-md flex items-center gap-3">
              <img
                src={session.user.image}
                alt=""
                className="w-10 h-10 rounded-full"
              />
              <div className="text-left">
                <p className="font-medium text-gray-800">{session.user.name}</p>
                <p className="text-sm text-gray-500">{session.user.email}</p>
              </div>
            </div>
            <Link
              href="/simulador"
              className="block w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded transition"
            >
              Comenzar Nuevo Intento
            </Link>
            <Link
              href="/dashboard"
              className="block w-full bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 font-medium py-2 px-4 rounded transition"
            >
              Ver Dashboard
            </Link>
            <button
              onClick={() => signOut()}
              className="text-sm text-gray-500 hover:text-gray-700 underline"
            >
              Cerrar sesión
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="bg-yellow-50 text-yellow-800 p-4 rounded-md text-sm">
              Inicia sesión con Google para guardar tu progreso y ver tu
              historial de intentos.
            </div>
            <button
              onClick={() => signIn('google', { callbackUrl: '/simulador' })}
              className="w-full bg-white border-2 border-gray-300 hover:bg-gray-50 text-gray-700 font-medium py-3 px-4 rounded transition flex items-center justify-center gap-2"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              Iniciar sesión con Google
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
