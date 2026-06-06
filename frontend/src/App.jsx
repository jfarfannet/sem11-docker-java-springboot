import React, { useState, useEffect } from 'react'
import ContactList from './components/ContactList'
import ContactForm from './components/ContactForm'
import * as api from './services/contactoService'

function App() {
  const [contactos, setContactos] = useState([])
  const [selected, setSelected] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [loading, setLoading] = useState(true)
  const [globalError, setGlobalError] = useState('')

  useEffect(() => {
    loadContactos()
  }, [])

  const loadContactos = async () => {
    try {
      setLoading(true)
      const data = await api.getAll()
      setContactos(data)
      setGlobalError('')
    } catch {
      setGlobalError('No se pudo conectar con el backend. Verifica que esté corriendo.')
    } finally {
      setLoading(false)
    }
  }

  const handleSave = async (contacto) => {
    if (contacto.id) {
      await api.update(contacto.id, contacto)
    } else {
      await api.create(contacto)
    }
    setShowForm(false)
    setSelected(null)
    await loadContactos()
  }

  const handleEdit = (contacto) => {
    setSelected(contacto)
    setShowForm(true)
  }

  const handleDelete = async (id) => {
    if (!window.confirm('¿Seguro que deseas eliminar este contacto?')) return
    await api.remove(id)
    await loadContactos()
  }

  const handleNew = () => {
    setSelected(null)
    setShowForm(true)
  }

  const handleCancel = () => {
    setShowForm(false)
    setSelected(null)
  }

  return (
    <div className="container">
      <header className="app-header">
        <h1>Gestión de Contactos</h1>
        {!showForm && (
          <button className="btn btn-primary" onClick={handleNew}>
            + Nuevo Contacto
          </button>
        )}
      </header>

      {globalError && <p className="error-msg">{globalError}</p>}

      {showForm ? (
        <ContactForm
          contacto={selected}
          onSave={handleSave}
          onCancel={handleCancel}
        />
      ) : (
        <>
          {loading ? (
            <p className="loading-msg">Cargando contactos...</p>
          ) : (
            <ContactList
              contactos={contactos}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          )}
        </>
      )}
    </div>
  )
}

export default App
