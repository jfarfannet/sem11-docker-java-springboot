import React from 'react'

function ContactList({ contactos, onEdit, onDelete }) {
  if (contactos.length === 0) {
    return <p className="empty-msg">No hay contactos registrados. Crea el primero.</p>
  }

  return (
    <table className="contacts-table">
      <thead>
        <tr>
          <th>#</th>
          <th>Nombre</th>
          <th>Apellido</th>
          <th>Email</th>
          <th>Teléfono</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        {contactos.map((c, i) => (
          <tr key={c.id}>
            <td>{i + 1}</td>
            <td>{c.nombre}</td>
            <td>{c.apellido}</td>
            <td>{c.email}</td>
            <td>{c.telefono || '—'}</td>
            <td className="actions-cell">
              <button className="btn btn-edit" onClick={() => onEdit(c)}>
                Editar
              </button>
              <button className="btn btn-delete" onClick={() => onDelete(c.id)}>
                Eliminar
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export default ContactList
