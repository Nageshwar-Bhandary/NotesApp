import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'

import Landing from '../pages/Landing'

describe('Landing page', () => {
  it('renders hero call-to-action', () => {
    render(
      <MemoryRouter>
        <Landing />
      </MemoryRouter>
    )

    expect(screen.getByText(/Get started — Free/i)).toBeInTheDocument()
  })
})

