import React, { useState, useEffect } from 'react'

const EMPTY = { nombre: '', apellido: '', email: '', telefono: '' }

function ContactForm({ contacto, onSave, onCancel }) {
  const [form, setForm] = useState(EMPTY)
  const [error, setError] = useState('')

  useEffect(() => {
    setForm(contacto ? {
      nombre: contacto.nombre || '',
      apellido: contacto.apellido || '',
      email: contacto.email || '',
      telefono: contacto.telefono || '',
    } : EMPTY)
    setError('')
  }, [contacto])

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    try {
      await onSave(contacto ? { ...form, id: contacto.id } : form)
    } catch (err) {
      setError(err.response?.data?.message || 'Error al guardar el contacto.')
    }
  }

  return (
    <div className="form-card">
      <h2>{contacto ? 'Editar Contacto' : 'Nuevo Contacto'}</h2>
      {error && <p className="error-msg">{error}</p>}
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="nombre">Nombre *</label>
          <input
            id="nombre"
            name="nombre"
            value={form.nombre}
            onChange={handleChange}
            placeholder="Ej: Juan"
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="apellido">Apellido *</label>
          <input
            id="apellido"
            name="apellido"
            value={form.apellido}
            onChange={handleChange}
            placeholder="Ej: Pérez"
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="email">Email *</label>
          <input
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Ej: juan@example.com"
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="telefono">Teléfono</label>
          <input
            id="telefono"
            name="telefono"
            value={form.telefono}
            onChange={handleChange}
            placeholder="Ej: 999888777"
          />
        </div>
        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            {contacto ? 'Actualizar' : 'Guardar'}
          </button>
          <button type="button" className="btn btn-secondary" onClick={onCancel}>
            Cancelar
          </button>
        </div>
      </form>
    </div>
  )
}

export default ContactForm
