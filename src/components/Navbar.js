'use client'

import Link from 'next/link'
import { useSession, signIn, signOut } from 'next-auth/react'
import { usePathname } from 'next/navigation'

export default function Navbar() {
  const { data: session } = useSession()
  const pathname = usePathname()

  if (pathname.startsWith('/simulador') && pathname !== '/simulador') {
    return null
  }

  const linkClass = (href) =>
    `text-sm font-medium transition-colors ${
      pathname === href
        ? 'text-blue-600 border-b-2 border-blue-600'
        : 'text-gray-600 hover:text-blue-600'
    }`

  return (
    <nav className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <Link href="/" className="text-lg font-bold text-blue-800">
            📝 Senescyt
          </Link>
          <div className="flex items-center gap-4">
            {session ? (
              <Link href="/simulador" className={linkClass('/simulador')}>
                Simulador
              </Link>
            ) : (
              <button
                onClick={() => signIn('google', { callbackUrl: '/simulador' })}
                className={linkClass('/simulador')}
              >
                Simulador
              </button>
            )}
            {session && (
              <>
                <Link href="/dashboard" className={linkClass('/dashboard')}>
                  Mi Dashboard
                </Link>
                <Link href="/admin" className={linkClass('/admin')}>
                  Panel General
                </Link>
              </>
            )}
          </div>
        </div>

        <div className="flex items-center gap-3">
          {session ? (
            <>
              <span className="text-sm text-gray-500 hidden sm:block">
                {session.user.name}
              </span>
              <img
                src={session.user.image}
                alt=""
                className="w-7 h-7 rounded-full"
              />
              <button
                onClick={() => signOut()}
                className="text-xs text-gray-500 hover:text-red-600 transition-colors"
              >
                Salir
              </button>
            </>
          ) : (
            <button
              onClick={() => signIn('google', { callbackUrl: '/simulador' })}
              className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium py-1.5 px-4 rounded transition"
            >
              Iniciar sesión
            </button>
          )}
        </div>
      </div>
    </nav>
  )
}
