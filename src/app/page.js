import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import LoginPage from '@/components/LoginPage'
import WelcomeBack from '@/components/WelcomeBack'

export default async function Home() {
  const session = await getServerSession(authOptions)

  if (session?.user?.id) {
    return <WelcomeBack name={session.user.name} />
  }

  return <LoginPage />
}
