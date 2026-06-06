import axios from 'axios'

// En local: Vite proxy redirige /api → http://localhost:9000
// En Docker: nginx proxy redirige /api → http://backend:9000
const BASE = '/api/contactos'

export const getAll = async () => {
  const { data } = await axios.get(BASE)
  return data
}

export const getById = async (id) => {
  const { data } = await axios.get(`${BASE}/${id}`)
  return data
}

export const create = async (contacto) => {
  const { data } = await axios.post(BASE, contacto)
  return data
}

export const update = async (id, contacto) => {
  const { data } = await axios.put(`${BASE}/${id}`, contacto)
  return data
}

export const remove = async (id) => {
  await axios.delete(`${BASE}/${id}`)
}
