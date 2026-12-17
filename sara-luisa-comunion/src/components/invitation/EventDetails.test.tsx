import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { EventDetails } from './EventDetails'

describe('EventDetails', () => {
  afterEach(() => {
    cleanup()
    vi.restoreAllMocks()
    vi.unstubAllGlobals()
  })

  it('abre la ubicación confirmada de la recepción sin cambiar la de la misa', () => {
    vi.stubGlobal('matchMedia', () => ({ matches: false }))
    const open = vi.spyOn(window, 'open').mockImplementation(() => null)
    render(<EventDetails />)

    expect(screen.getByText('Estadero Primaveral')).toBeInTheDocument()
    expect(screen.queryByText('Consulta la ubicación en el mapa')).not.toBeInTheDocument()
    const buttons = screen.getAllByRole('button', { name: 'Ver en Google Maps' })
    fireEvent.click(buttons[0])
    expect(open.mock.calls[0][0]).toContain(encodeURIComponent('Santuario de Nuestra Señora del Rosario de Las Lajas'))
    fireEvent.click(buttons[1])
    expect(open.mock.calls[1][0]).toBe('https://maps.app.goo.gl/AXsBMVATBNH9gnB1A')
    expect(screen.queryByText(/Carrera 6ta/)).not.toBeInTheDocument()
  })
})
