import { useState } from 'react'
import Registro from './components/Registro'
import './App.css'

const App = () => {
  const [alert, setAlert] = useState({ message: '', type: '' })

  return (
    <div className="App">
      <Registro alert={alert} setAlert={setAlert} />
    </div>
  )
}

export default App
