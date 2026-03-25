import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import ProductForm from './ProductForm'

describe('ProductForm', () => {
  it('shows validation and blocks submit when required fields are empty', () => {
    const onSubmit = vi.fn()
    render(<ProductForm existingProducts={[]} onSubmit={onSubmit} />)

    fireEvent.change(screen.getByLabelText('Quantity'), { target: { value: -1 } })
    fireEvent.change(screen.getByLabelText('Unit Price'), { target: { value: -1 } })
    fireEvent.click(screen.getByRole('button', { name: /save product/i }))

    expect(onSubmit).not.toHaveBeenCalled()
    expect(screen.getByText(/product name is required/i)).toBeInTheDocument()
  })

  it('submits valid values', () => {
    const onSubmit = vi.fn()
    render(<ProductForm existingProducts={[]} onSubmit={onSubmit} />)

    fireEvent.change(screen.getByLabelText('Product Name'), { target: { value: 'Router' } })
    fireEvent.change(screen.getByLabelText('SKU'), { target: { value: 'R-10' } })
    fireEvent.change(screen.getByLabelText('Category'), { target: { value: 'Networking' } })
    fireEvent.change(screen.getByLabelText('Quantity'), { target: { value: 4 } })
    fireEvent.change(screen.getByLabelText('Unit Price'), { target: { value: 20 } })
    fireEvent.change(screen.getByLabelText('Location'), { target: { value: 'Rack 1' } })

    fireEvent.click(screen.getByRole('button', { name: /save product/i }))

    expect(onSubmit).toHaveBeenCalledTimes(1)
    expect(onSubmit.mock.calls[0][0]).toMatchObject({
      name: 'Router',
      sku: 'R-10',
      category: 'Networking',
      quantity: '4',
      unitPrice: '20',
      location: 'Rack 1',
    })
  })
})
