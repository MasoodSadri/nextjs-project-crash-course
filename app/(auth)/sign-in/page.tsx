import Link from 'next/link'
import { redirect } from 'next/navigation'

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

import { auth } from '@/auth'

import SingInForm from './SignInForm'

async function SingInPage(props: {
  searchParams: Promise<{ callback: string }>
}) {
  const { callback } = await props.searchParams

  const session = await auth()

  if (session) {
    return redirect(callback || '/')
  }

  return (
    <div className='min-h-screen flex items-center justify-center'>
      <Card className='w-full max-w-md'>
        <CardHeader className='space-y-4'>
          <Link href='/'>بازگشت به فروشگاه</Link>
          <CardTitle className='text-center'>ورود</CardTitle>
          <CardDescription className='text-center'>
            ورود به حساب کاربری
          </CardDescription>
        </CardHeader>
        <CardContent className='space-y-4'>
          <SingInForm />
        </CardContent>
      </Card>
    </div>
  )
}

export default SingInPage
