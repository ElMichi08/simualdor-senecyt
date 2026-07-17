import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { redirect } from 'next/navigation'
import prisma from '@/lib/prisma'
import Link from 'next/link'

export default async function DashboardPage() {
  const session = await getServerSession(authOptions)
  if (!session?.user?.id) redirect('/')

  const attempts = await prisma.attempt.findMany({
    where: { userId: session.user.id },
    orderBy: { completedAt: 'desc' },
  })

  const avgScore =
    attempts.length > 0
      ? Math.round(attempts.reduce((sum, a) => sum + a.score1000, 0) / attempts.length)
      : null

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white p-6 rounded-xl shadow-md mb-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
              <p className="text-gray-500">{session.user.name}</p>
            </div>
            <div className="flex gap-3">
              <Link href="/simulador" className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded transition text-sm">
                Nuevo Intento
              </Link>
              <Link href="/" className="bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 font-medium py-2 px-4 rounded transition text-sm">
                Inicio
              </Link>
            </div>
          </div>

          {attempts.length > 0 ? (
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="bg-blue-50 p-4 rounded-lg text-center">
                <p className="text-2xl font-bold text-blue-700">{attempts.length}</p>
                <p className="text-sm text-gray-600">Intentos</p>
              </div>
              <div className="bg-green-50 p-4 rounded-lg text-center">
                <p className="text-2xl font-bold text-green-700">{avgScore}</p>
                <p className="text-sm text-gray-600">Promedio /1000</p>
              </div>
              <div className="bg-purple-50 p-4 rounded-lg text-center">
                <p className="text-2xl font-bold text-purple-700">{Math.max(...attempts.map(a => a.score1000), 0)}</p>
                <p className="text-sm text-gray-600">Mejor puntaje</p>
              </div>
            </div>
          ) : (
            <div className="bg-yellow-50 border-l-4 border-yellow-400 text-yellow-800 p-4 rounded mb-6">
              Aún no has realizado ningún intento. ¡Comienza el simulador!
            </div>
          )}
        </div>

        {attempts.length > 0 && (
          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            <h2 className="text-lg font-bold text-gray-800 p-6 pb-0">Historial de Intentos</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-200 text-gray-500 uppercase text-xs">
                    <th className="text-left p-4">Fecha</th>
                    <th className="text-center p-4">Aciertos</th>
                    <th className="text-center p-4">Puntaje</th>
                    <th className="text-center p-4">Tiempo</th>
                    <th className="text-right p-4">Detalle</th>
                  </tr>
                </thead>
                <tbody>
                  {attempts.map(a => {
                    const minutes = Math.floor(a.timeSpent / 60)
                    const seconds = a.timeSpent % 60
                    return (
                      <tr key={a.id} className="border-b border-gray-100">
                        <td className="p-4 text-gray-700">
                          {new Date(a.completedAt).toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
                        </td>
                        <td className="p-4 text-center"><span className="font-medium">{a.score}/{a.total}</span></td>
                        <td className="p-4 text-center">
                          <span className={`font-bold ${a.score1000 >= 700 ? 'text-green-600' : a.score1000 >= 500 ? 'text-yellow-600' : 'text-red-600'}`}>
                            {a.score1000}/1000
                          </span>
                        </td>
                        <td className="p-4 text-center text-gray-600">{minutes}:{seconds.toString().padStart(2, '0')}</td>
                        <td className="p-4 text-right">
                          <Link href={`/dashboard/${a.id}`} className="text-blue-600 hover:text-blue-800 text-xs font-medium">
                            Ver →
                          </Link>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
