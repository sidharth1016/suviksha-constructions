import { useState } from 'react'

const initialState = { name: '', email: '', phone: '', message: '' }

export function useContactForm() {
  const [values, setValues] = useState(initialState)
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    setValues((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    // TODO: wire up to backend/email service
    setSubmitted(true)
    setValues(initialState)
  }

  return { values, submitted, handleChange, handleSubmit }
}
