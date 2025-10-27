import './Alert.css'

const Alert = ({ message, type }) => (
  <div className={`alert ${type === 'success' ? 'alert-success' : 'alert-danger'} custom-alert`} role="alert">
    {message}
  </div>
)

export default Alert
