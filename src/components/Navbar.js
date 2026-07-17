'use client'

import Link from 'next/link'
import { useSession, signIn, signOut } from 'next-auth/react'
import { usePathname } from 'next/navigation'
import { GraduationCap } from 'lucide-react'
import Avatar from '@/components/ui/Avatar'
import ThemeToggle from '@/components/ui/ThemeToggle'

export default function Navbar() {
  const { data: session } = useSession()
  const pathname = usePathname()

  if (pathname.startsWith('/simulador') && pathname !== '/simulador') {
    return null
  }

  const linkClass = (href) =>
    `text-sm font-medium transition-colors border-b-2 pb-4 -mb-4 ${
      pathname === href
        ? 'text-accent border-accent'
        : 'text-text-secondary border-transparent hover:text-text-primary'
    }`

  return (
    <nav className="bg-surface border-b border-border">
      <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-2 text-lg font-bold text-text-primary">
            <GraduationCap className="text-accent" size={22} />
            Senescyt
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
          <ThemeToggle />
          {session ? (
            <>
              <span className="text-sm text-text-secondary hidden sm:block">
                {session.user.name}
              </span>
              <Avatar src={session.user.image} name={session.user.name} size={28} />
              <button
                onClick={() => signOut()}
                className="text-xs text-text-secondary hover:text-error transition-colors"
              >
                Salir
              </button>
            </>
          ) : (
            <button
              onClick={() => signIn('google', { callbackUrl: '/simulador' })}
              className="bg-accent hover:bg-accent-hover text-white text-sm font-medium py-1.5 px-4 rounded-lg transition-colors"
            >
              Iniciar sesión
            </button>
          )}
        </div>
      </div>
    </nav>
  )
}
