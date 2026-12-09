import { useMemo, useState } from 'react'
import { CinematicCover } from './components/cinematic-intro/CinematicCover'
import { PhotoShowcase } from './components/invitation/PhotoShowcase'
import { CoupleIntro } from './components/invitation/CoupleIntro'
import { EventDetails } from './components/invitation/EventDetails'
import { Countdown } from './components/invitation/Countdown'
import { RsvpWhatsApp } from './components/invitation/RsvpWhatsApp'
import { FarewellMessage } from './components/invitation/FarewellMessage'
import { MusicPlayer } from './components/invitation/MusicPlayer'
import { GuestLinkManager } from './components/admin/GuestLinkManager'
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
  const isAdminView = useMemo(() => new URLSearchParams(window.location.search).get('admin') === '1', [])

  if (isAdminView) {
    return <GuestLinkManager />
  }

  const resolvedGuest = guestResolution.kind === 'found' ? guestResolution.guest : undefined

  return (
    <>
      <CinematicCover revealed={isCoverRevealed} onReveal={() => setIsCoverRevealed(true)} onStart={music.play} />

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
        <RsvpWhatsApp guestName={resolvedGuest?.name} />
        <FarewellMessage />
      </main>

      <MusicPlayer music={music} />
    </>
  )
}

export default App
