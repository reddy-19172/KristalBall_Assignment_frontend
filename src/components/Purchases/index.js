import {useState} from 'react'
import API from '../../services/api'
import Navbar from '../Navbar'
import {getRole} from '../../utils/auth'
import './styles.css'

const Purchases = () => {
  const [data, setData] = useState({
    name:'', type:'', quantity:'', base:''
  })

  const submit = () => {
    API.post('/assets', data, {
      headers: {role: getRole()}
    })
    alert('Asset Added')
  }

  return (
    <div className="container">
      <Navbar />
      <h1>Add Asset</h1>

      <input placeholder="Name"
        onChange={e => setData({...data, name:e.target.value})}/>

      <input placeholder="Type"
        onChange={e => setData({...data, type:e.target.value})}/>

      <input placeholder="Quantity"
        onChange={e => setData({...data, quantity:e.target.value})}/>

      <input placeholder="Base"
        onChange={e => setData({...data, base:e.target.value})}/>

      <button onClick={submit}>Add</button>
    </div>
  )
}

export default Purchases