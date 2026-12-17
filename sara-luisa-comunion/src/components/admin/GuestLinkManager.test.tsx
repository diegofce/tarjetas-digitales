import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { GuestLinkManager } from './GuestLinkManager'

describe('GuestLinkManager', () => {
  afterEach(() => {
    cleanup()
    vi.restoreAllMocks()
    vi.unstubAllGlobals()
  })

  it('copia el mensaje personalizado y conserva la copia del enlace individual', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    vi.stubGlobal('navigator', { clipboard: { writeText } })
    render(<GuestLinkManager />)
    const row = screen.getByText('Joven Daniel López').closest('tr')!

    fireEvent.click(within(row).getByRole('button', { name: 'Copiar mensaje' }))
    await waitFor(() => expect(writeText).toHaveBeenCalledOnce())
    expect(writeText.mock.calls[0][0]).toContain('Joven Daniel López')
    expect(writeText.mock.calls[0][0]).toContain('?g=LOP2DL')

    fireEvent.click(within(row).getByRole('button', { name: 'Copiar enlace' }))
    await waitFor(() => expect(writeText).toHaveBeenCalledTimes(2))
    expect(writeText.mock.calls[1][0]).toMatch(/\?g=LOP2DL$/)
  })
})
