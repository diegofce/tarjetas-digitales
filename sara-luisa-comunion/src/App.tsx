import { useCallback, useMemo, useState } from 'react'
import { CinematicCover } from './components/cinematic-intro/CinematicCover'
import { PhotoShowcase } from './components/invitation/PhotoShowcase'
import { CoupleIntro } from './components/invitation/CoupleIntro'
import { EventDetails } from './components/invitation/EventDetails'
import { Countdown } from './components/invitation/Countdown'
import { RsvpWhatsApp } from './components/invitation/RsvpWhatsApp'
import { FarewellMessage } from './components/invitation/FarewellMessage'
import { MusicPlayer } from './components/invitation/MusicPlayer'
import { GuestLinkManager } from './components/admin/GuestLinkManager'
import { SectionContainer } from './components/common/SectionContainer'
import { OrnamentalDivider } from './components/common/OrnamentalDivider'
import { useGuest } from './hooks/useGuest'
import { useBackgroundMusic } from './hooks/useBackgroundMusic'
import type { Guest } from './types/guest.types'
import './App.css'

/** "Querido"/"Querida" según el tratamiento original de la lista de invitados. */
function buildGuestGreeting(guest: Guest): string {
  const feminineForms = ['Sra.', 'Srta.']
  const prefix = feminineForms.includes(guest.honorific ?? '') ? 'Querida' : 'Querido'
  return `${prefix} ${guest.name}`
}

function App() {
  const [isCoverRevealed, setIsCoverRevealed] = useState(false)
  const guestResolution = useGuest()
  const music = useBackgroundMusic()
  const revealCover = useCallback(() => setIsCoverRevealed(true), [])
  const isAdminView = useMemo(() => new URLSearchParams(window.location.search).get('admin') === '1', [])

  if (isAdminView) {
    return <GuestLinkManager />
  }

  const resolvedGuest = guestResolution.kind === 'found' ? guestResolution.guest : undefined

  return (
    <>
      <CinematicCover revealed={isCoverRevealed} onReveal={revealCover} onStart={music.play} />

      <main className="invitation">
        {guestResolution.kind === 'not-found' ? (
          <p className="guestNotice" role="status">
            No pudimos identificar tu invitación personalizada, pero con gusto puedes disfrutarla igualmente.
          </p>
        ) : null}

        <CoupleIntro
          guestGreeting={resolvedGuest ? buildGuestGreeting(resolvedGuest) : undefined}
          guestMaxGuests={resolvedGuest?.maxGuests}
        />
        <PhotoShowcase />
        <EventDetails />
        <Countdown />
        <SectionContainer id="lluvia-de-sobres" title="Lluvia de sobres">
          <OrnamentalDivider />
          <svg className="envelopeOrnament" viewBox="0 0 120 90" aria-hidden="true">
            <path className="envelopeSparkle" d="M17 15 L19 21 L25 23 L19 25 L17 31 L15 25 L9 23 L15 21 Z M101 7 L102.5 11.5 L107 13 L102.5 14.5 L101 19 L99.5 14.5 L95 13 L99.5 11.5 Z" />
            <rect x="22" y="25" width="76" height="49" rx="4" fill="var(--color-white-glow)" stroke="currentColor" strokeWidth="1.5" />
            <path d="M23 29 L60 53 L97 29 M23 71 L48 50 M97 71 L72 50" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
            <circle cx="60" cy="52" r="7" fill="var(--color-champagne)" stroke="currentColor" strokeWidth="1" />
            <path d="M60 55 C54 51 58 47 60 50 C62 47 66 51 60 55 Z" fill="currentColor" />
          </svg>
          <p className="envelopeMessage">Tu presencia es nuestro mejor regalo. Si deseas tener un detalle con nosotras, tendremos lluvia de sobres.</p>
        </SectionContainer>
        <RsvpWhatsApp guestName={resolvedGuest?.name} />
        <FarewellMessage />
      </main>

      <MusicPlayer music={music} />
    </>
  )
}

export default App
