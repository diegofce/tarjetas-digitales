import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { MusicPlayer } from '../components/invitation/MusicPlayer'
import { useBackgroundMusic } from './useBackgroundMusic'

function TestPlayer() {
  return <MusicPlayer music={useBackgroundMusic()} />
}

describe('useBackgroundMusic', () => {
  afterEach(() => {
    cleanup()
    vi.restoreAllMocks()
    vi.unstubAllGlobals()
  })

  it('pausa la música al ocultar la página y no la reanuda al volver', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      ok: true,
      headers: { get: () => 'audio/mpeg' },
    }))
    const hidden = vi.spyOn(document, 'hidden', 'get').mockReturnValue(false)
    const play = vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue()
    const pause = vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(function (this: HTMLMediaElement) {
      this.dispatchEvent(new Event('pause'))
    })
    const { container } = render(<TestPlayer />)
    await waitFor(() => expect(screen.getByRole('button', { name: 'Reproducir música' })).toBeEnabled())

    fireEvent.click(screen.getByRole('button', { name: 'Reproducir música' }))
    fireEvent.play(container.querySelector('audio')!)
    expect(screen.getByRole('button', { name: 'Pausar música' })).toBeInTheDocument()

    hidden.mockReturnValue(true)
    act(() => document.dispatchEvent(new Event('visibilitychange')))
    expect(pause).toHaveBeenCalledTimes(1)
    expect(screen.getByRole('button', { name: 'Reproducir música' })).toBeInTheDocument()

    hidden.mockReturnValue(false)
    act(() => document.dispatchEvent(new Event('visibilitychange')))
    expect(play).toHaveBeenCalledTimes(1)

    act(() => window.dispatchEvent(new Event('pagehide')))
    expect(pause).toHaveBeenCalledTimes(2)
  })
})
