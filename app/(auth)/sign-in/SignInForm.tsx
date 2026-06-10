'use client'

import { useActionState } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'

import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'

import { singInWithCrendentials } from '@/lib/actions/user.actions'

function SingInForm() {
  const [data, action] = useActionState(singInWithCrendentials, {
    success: false,
    message: '',
  })

  const searchParams = useSearchParams()

  const callbackUrl = searchParams.get('callbackUrl') || '/'

  return (
    <>
      <form action={action}>
        <input type='hidden' name='callbackUrl' value={callbackUrl} />
        <div className='space-y-6'>
          <div>
            <Label htmlFor='email' className='mb-2'>
              ایمیل
            </Label>
            <Input
              id='email'
              name='email'
              type='email'
              required
              autoComplete='email'
            />
          </div>
          <div>
            <Label htmlFor='password' className='mb-2'>
              ایمیل
            </Label>
            <Input
              id='password'
              name='password'
              type='password'
              required
              autoComplete='password'
            />
          </div>
          <div>
            <Button className='w-full' variant='default'>
              ورود
            </Button>
          </div>

          {data && !data.success && (
            <div className='text-center text-destructive'>{data.message}</div>
          )}

          <div className='text-sm text-center'>
            <Link href='/sign-up'>ثبت نام</Link>
          </div>
        </div>
      </form>
    </>
  )
}

export default SingInForm
