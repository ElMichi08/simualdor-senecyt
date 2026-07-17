import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { redirect } from 'next/navigation'
import SenescytSimulator from '@/components/SenescytSimulator'

export default async function SimuladorPage() {
  const session = await getServerSession(authOptions)
  if (!session?.user?.id) redirect('/')

  return (
    <div className="min-h-screen bg-gray-100">
      <SenescytSimulator userId={session.user.id} />
    </div>
  )
}
