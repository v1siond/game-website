'use client'

import Link from 'next/link'
import { useEffect, useState, type ReactNode } from 'react'
import { SITE_RETURN_KEY, returnPathOf } from '@/lib/siteReturn'
import { readStored } from '@/lib/storage'

/** The CV's way back: the home page in the server render, then the page this visit came from (the worlds or the
 *  home page) once the stored path is read. */
export function BackToSiteLink({ className, children }: Readonly<{ className: string; children: ReactNode }>) {
  const [href, setHref] = useState(returnPathOf(null))
  useEffect(() => setHref(returnPathOf(readStored('session', SITE_RETURN_KEY))), [])
  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  )
}
