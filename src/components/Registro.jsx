import SocialButton from './SocialButton'
import Formulario from './Formulario'
import './Registro.css'

const Registro = ({ alert, setAlert }) => (
  <div className="registro-container">
    <div className="card shadow-lg">
      <div className="card-body p-4">
        <h2 className="text-center mb-3">Crea una cuenta</h2>
        <div className="social-buttons d-flex justify-content-center gap-3 mb-3">
          <SocialButton icon="fa-brands fa-facebook-f" />
          <SocialButton icon="fa-brands fa-github" />
          <SocialButton icon="fa-brands fa-linkedin-in" />
        </div>
        <p className="text-center text-muted small mb-3">
          O usa tu email para registrarte
        </p>
        <Formulario alert={alert} setAlert={setAlert} />
      </div>
    </div>
  </div>
)

export default Registro
