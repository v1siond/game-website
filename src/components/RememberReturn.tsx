'use client'

import { useEffect } from 'react'
import { SITE_RETURN_KEY } from '@/lib/siteReturn'
import { writeStored } from '@/lib/storage'

/** Keeps the page the visitor is on as the place the CV's way back returns to, for the rest of the visit. */
export function RememberReturn({ path }: Readonly<{ path: string }>) {
  useEffect(() => writeStored('session', SITE_RETURN_KEY, path), [path])
  return null
}
