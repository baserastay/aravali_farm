'use client'
import type { SiteContent } from './types'
import { siteContent } from '@/app/data/properties'

// Aravali Farm has no backend: content comes from app/data/properties.ts.
// Same API as FunStay's useContent so the ported components work unchanged.
export const isSiteContent = (d: any): d is SiteContent => !!d && Array.isArray(d.properties)
export function useContent(): SiteContent { return siteContent }
