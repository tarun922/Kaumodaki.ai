import { useEffect } from 'react'
import { getMeta, applyMeta } from '../seo.js'
export default function useMeta(route) {
  useEffect(() => { applyMeta(getMeta(route)) }, [route.path])
}
