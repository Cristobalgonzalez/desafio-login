import { useState } from 'react'
import Alert from './Alert'
import './Formulario.css'

const Formulario = ({ alert, setAlert }) => {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    password: '',
    confirmPassword: ''
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
  }

  const validarEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!formData.nombre || !formData.email || !formData.password || !formData.confirmPassword) {
      return setAlert({ message: 'Completa todos los campos !', type: 'danger' })
    }

    if (!validarEmail(formData.email)) {
      return setAlert({ message: 'Por favor, ingresa un email válido', type: 'danger' })
    }

    if (formData.password.length < 6) {
      return setAlert({ message: 'La contraseña debe tener al menos 6 caracteres', type: 'danger' })
    }

    if (formData.password !== formData.confirmPassword) {
      return setAlert({ message: 'Las contraseñas no coinciden', type: 'danger' })
    }

    setAlert({ message: '¡Registro exitoso! Bienvenido/a', type: 'success' })
    setFormData({ nombre: '', email: '', password: '', confirmPassword: '' })
  }

  return (
    <form onSubmit={handleSubmit} className="formulario">
      <div className="mb-3">
        <input
          type="text"
          className="form-control"
          name="nombre"
          placeholder="Nombre"
          value={formData.nombre}
          onChange={handleChange}
        />
      </div>

      <div className="mb-3">
        <input
          type="text"
          className="form-control"
          name="email"
          placeholder="tuemail@ejemplo.com"
          value={formData.email}
          onChange={handleChange}
        />
      </div>

      <div className="mb-3">
        <input
          type="password"
          className="form-control"
          name="password"
          placeholder="Contraseña"
          value={formData.password}
          onChange={handleChange}
        />
      </div>

      <div className="mb-3">
        <input
          type="password"
          className="form-control"
          name="confirmPassword"
          placeholder="Confirma tu contraseña"
          value={formData.confirmPassword}
          onChange={handleChange}
        />
      </div>

      {alert.message && <Alert message={alert.message} type={alert.type} />}

      <button type="submit" className="btn btn-success w-100 btn-registrarse">
        Registrarse
      </button>
    </form>
  )
}

export default Formulario
