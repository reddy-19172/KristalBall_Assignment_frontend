import {useState} from 'react'
import API from '../../services/api'
import Navbar from '../Navbar'
import {getRole} from '../../utils/auth'
import './styles.css'

const Transfers = () => {
  const [data, setData] = useState({id:'', toBase:''})

  const transfer = () => {
    API.post('/transfers', data, {
      headers: {role: getRole()}
    })
    alert('Transferred')
  }

  return (
    <div className="container">
      <Navbar />
      <h1>Transfer Asset</h1>

      <input placeholder="Asset ID"
        onChange={e => setData({...data, id:e.target.value})}/>

      <input placeholder="To Base"
        onChange={e => setData({...data, toBase:e.target.value})}/>

      <button onClick={transfer}>Transfer</button>
    </div>
  )
}

export default Transfers