import React, { useState } from 'react'
import './Contact.css'

export const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm({ ...form, [name]: value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Form Submitted:', form)
    alert('Thank you for contacting us!')
    setForm({ name: '', email: '', message: '' })
  }

  return (
    <div className="contact-container">
      <h1>📨 Contact Us</h1>
      <p>If you have any questions or feedback, feel free to get in touch!</p>
      <form onSubmit={handleSubmit} className="contact-form">
        <label htmlFor="name">Name</label>
        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <label htmlFor="email">Email</label>
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <label htmlFor="message">Message</label>
        <textarea
          name="message"
          rows="5"
          value={form.message}
          onChange={handleChange}
          required
        ></textarea>

        <button type="submit" className="contact-button">Send Message</button>
      </form>
    </div>
  )
}
