'use client'

import KeigoDial       from './signature/KeigoDial'
import ChansonsJukebox from './signature/ChansonsJukebox'
import FlamencoFan     from './signature/FlamencoFan'
import CompoundBuilder from './signature/CompoundBuilder'
import VespaGestures   from './signature/VespaGestures'

export default function LangSignature({ slug }: { slug: string }) {
  switch (slug) {
    case 'japanese': return <KeigoDial />
    case 'french':   return <ChansonsJukebox />
    case 'spanish':  return <FlamencoFan />
    case 'german':   return <CompoundBuilder />
    case 'italian':  return <VespaGestures />
    default:         return null
  }
}
