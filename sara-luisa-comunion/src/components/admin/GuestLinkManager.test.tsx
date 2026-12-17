import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { GuestLinkManager } from './GuestLinkManager'

describe('GuestLinkManager', () => {
  afterEach(() => {
    cleanup()
    vi.restoreAllMocks()
    vi.unstubAllGlobals()
  })

  it('copia el mensaje personalizado con su enlace desde un único botón', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    vi.stubGlobal('navigator', { clipboard: { writeText } })
    render(<GuestLinkManager />)
    const row = screen.getByText('Joven Daniel López').closest('tr')!

    expect(within(row).getAllByRole('button')).toHaveLength(1)
    fireEvent.click(within(row).getByRole('button', { name: 'Copiar mensaje' }))
    await waitFor(() => expect(writeText).toHaveBeenCalledOnce())
    expect(writeText.mock.calls[0][0]).toContain('Joven Daniel López')
    expect(writeText.mock.calls[0][0]).toContain('?g=LOP2DL')
  })

  it('ofrece un enlace individual para Jesús Rosales y señora', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    vi.stubGlobal('navigator', { clipboard: { writeText } })
    render(<GuestLinkManager />)
    const row = screen.getByText('Sr. Jesús Rosales y señora').closest('tr')!

    expect(within(row).getByText('2')).toBeInTheDocument()
    fireEvent.click(within(row).getByRole('button', { name: 'Copiar mensaje' }))
    await waitFor(() => expect(writeText).toHaveBeenCalledOnce())
    expect(writeText.mock.calls[0][0]).toContain('?g=ROS4JS')
  })
})
