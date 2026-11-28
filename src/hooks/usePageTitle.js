import { useEffect } from 'react'

const DEFAULT = 'Naveed Sons Enterprises | PLASTAFIT Pipe & Fitting Manufacturer and Supplier'

export default function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | Naveed Sons Enterprises` : DEFAULT
  }, [title])
}
