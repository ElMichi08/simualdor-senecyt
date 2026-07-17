import Link from 'next/link'

export default function WelcomeBack({ name }) {
  return (
    <div className="min-h-[calc(100vh-3.5rem)] flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="bg-white p-10 rounded-2xl shadow-xl max-w-md w-full text-center">
        <div className="text-5xl mb-4">📝</div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Hola, {name?.split(' ')[0] || 'de nuevo'}
        </h1>
        <p className="text-gray-500 mb-8">
          Ya iniciaste sesión. Cuando estés listo, comienza tu intento del
          simulador de 40 preguntas.
        </p>

        <Link
          href="/simulador"
          className="w-full inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-xl transition"
        >
          Ir al Simulador
        </Link>

        <div className="mt-4">
          <Link
            href="/dashboard"
            className="text-sm text-blue-600 hover:text-blue-800"
          >
            Ver mi Dashboard
          </Link>
        </div>
      </div>
    </div>
  )
}
