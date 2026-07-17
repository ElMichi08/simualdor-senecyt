import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { redirect } from 'next/navigation'
import prisma from '@/lib/prisma'
import Link from 'next/link'

export default async function AdminPage() {
  const session = await getServerSession(authOptions)
  if (!session?.user?.id) redirect('/')

  const users = await prisma.user.findMany({
    include: {
      attempts: {
        orderBy: { completedAt: 'desc' },
      },
    },
    orderBy: { createdAt: 'desc' },
  })

  const totalAttempts = users.reduce((sum, u) => sum + u.attempts.length, 0)
  const bestScore =
    users.length > 0
      ? Math.max(
          ...users.map((u) =>
            u.attempts.length > 0
              ? Math.max(...u.attempts.map((a) => a.score1000))
              : 0
          )
        )
      : 0

  const allScores = users.flatMap((u) => u.attempts.map((a) => a.score1000))
  const avgScore =
    allScores.length > 0
      ? Math.round(allScores.reduce((a, b) => a + b, 0) / allScores.length)
      : 0

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-6">
          <Link href="/" className="text-blue-600 hover:text-blue-800 text-sm">
            ← Inicio
          </Link>
        </div>

        <h1 className="text-2xl font-bold text-gray-800 mb-6">
          📊 Panel General — Todos los Usuarios
        </h1>

        <div className="grid grid-cols-4 gap-4 mb-8">
          <div className="bg-white p-4 rounded-xl shadow-sm text-center">
            <p className="text-2xl font-bold text-blue-700">{users.length}</p>
            <p className="text-sm text-gray-600">Usuarios registrados</p>
          </div>
          <div className="bg-white p-4 rounded-xl shadow-sm text-center">
            <p className="text-2xl font-bold text-green-700">
              {totalAttempts}
            </p>
            <p className="text-sm text-gray-600">Intentos totales</p>
          </div>
          <div className="bg-white p-4 rounded-xl shadow-sm text-center">
            <p className="text-2xl font-bold text-purple-700">{avgScore}</p>
            <p className="text-sm text-gray-600">Promedio global /1000</p>
          </div>
          <div className="bg-white p-4 rounded-xl shadow-sm text-center">
            <p className="text-2xl font-bold text-yellow-700">{bestScore}</p>
            <p className="text-sm text-gray-600">Mejor puntaje /1000</p>
          </div>
        </div>

        {users.length === 0 ? (
          <div className="bg-yellow-50 border-l-4 border-yellow-400 text-yellow-800 p-4 rounded">
            No hay usuarios registrados aún.
          </div>
        ) : (
          <div className="space-y-6">
            {users.map((user) => (
              <div
                key={user.id}
                className="bg-white rounded-xl shadow-sm overflow-hidden"
              >
                <div className="p-4 border-b border-gray-100 flex items-center gap-3">
                  <img
                    src={user.image}
                    alt=""
                    className="w-8 h-8 rounded-full"
                  />
                  <div>
                    <p className="font-medium text-gray-800">{user.name}</p>
                    <p className="text-xs text-gray-500">
                      {user.email} — {user.attempts.length} intento(s)
                    </p>
                  </div>
                </div>
                {user.attempts.length > 0 && (
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="bg-gray-50 text-gray-500 uppercase text-xs">
                          <th className="text-left p-3">Fecha</th>
                          <th className="text-center p-3">Aciertos</th>
                          <th className="text-center p-3">Puntaje</th>
                          <th className="text-center p-3">Tiempo</th>
                        </tr>
                      </thead>
                      <tbody>
                        {user.attempts.slice(0, 5).map((a) => (
                          <tr key={a.id} className="border-b border-gray-50">
                            <td className="p-3 text-gray-600">
                              {new Date(a.completedAt).toLocaleDateString(
                                'es-ES',
                                {
                                  day: 'numeric',
                                  month: 'short',
                                  hour: '2-digit',
                                  minute: '2-digit',
                                }
                              )}
                            </td>
                            <td className="p-3 text-center">
                              {a.score}/{a.total}
                            </td>
                            <td className="p-3 text-center">
                              <span
                                className={`font-bold ${
                                  a.score1000 >= 700
                                    ? 'text-green-600'
                                    : a.score1000 >= 500
                                      ? 'text-yellow-600'
                                      : 'text-red-600'
                                }`}
                              >
                                {a.score1000}
                              </span>
                            </td>
                            <td className="p-3 text-center text-gray-600">
                              {Math.floor(a.timeSpent / 60)}:
                              {(a.timeSpent % 60).toString().padStart(2, '0')}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
