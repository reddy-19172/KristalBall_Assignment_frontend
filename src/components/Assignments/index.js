import {useState} from 'react'
import API from '../../services/api'
import Navbar from '../Navbar'
import {getRole} from '../../utils/auth'
import './styles.css'

const Assignments = () => {
  const [data, setData] = useState({id:'', assignedTo:''})

  const assign = () => {
    API.post('/assignments', data, {
      headers: {role: getRole()}
    })
    alert('Assigned')
  }

  return (
    <div className="container">
      <Navbar />
      <h1>Assign Asset</h1>

      <input placeholder="Asset ID"
        onChange={e => setData({...data, id:e.target.value})}/>

      <input placeholder="Assign To"
        onChange={e => setData({...data, assignedTo:e.target.value})}/>

      <button onClick={assign}>Assign</button>
    </div>
  )
}

export default Assignments