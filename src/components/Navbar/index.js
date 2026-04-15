import {Link, useNavigate} from 'react-router-dom'
import {logout} from '../../utils/auth'
import './styles.css'

const Navbar = () => {
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <div className="nav">
      <Link to="/dashboard">Dashboard</Link>
      <Link to="/purchases">Purchases</Link>
      <Link to="/transfers">Transfers</Link>
      <Link to="/assignments">Assignments</Link>
      <button onClick={handleLogout}>Logout</button>
    </div>
  )
}

export default Navbar