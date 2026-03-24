import First from './First'
import { render, screen } from '@testing-library/react'

describe('First', () => {
  it('renders without crashing', () => {
    render(<First />)
    expect(true).toBeTruthy()

    const heading = screen.getByRole('heading')
    expect(heading).toBeInTheDocument()
  })
})
