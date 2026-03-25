import { useMemo, useState } from 'react'

export default function useProducts() {
  const [products, setProducts] = useState([])

  const productsById = useMemo(() => {
    return products.reduce((accumulator, product) => {
      accumulator[product.id] = product
      return accumulator
    }, {})
  }, [products])

  return {
    products,
    productsById,
    setProducts,
  }
}
