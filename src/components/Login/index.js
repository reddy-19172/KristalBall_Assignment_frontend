import {useState} from 'react'
import {useNavigate} from 'react-router-dom'
import API from '../../services/api'
import {setRole} from '../../utils/auth'
import './styles.css'

const Login = () => {
  const [data, setData] = useState({username:'', password:''})
  const navigate = useNavigate()

  const login = async () => {
    try {
      const res = await API.post('/login', data)
      setRole(res.data.role)
      navigate('/dashboard')
    } catch {
      alert('Invalid Credentials')
    }
  }

  return (
    <div className="login">
      <h1>Login</h1>

      <input placeholder="Username"
        onChange={e => setData({...data, username:e.target.value})}/>

      <input placeholder="Password"
        onChange={e => setData({...data, password:e.target.value})}/>

      <button onClick={login}>Login</button>
    </div>
  )
}

export default Login