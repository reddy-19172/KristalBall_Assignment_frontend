import {useEffect, useState} from 'react'
import API from '../../services/api'
import Navbar from '../Navbar'
import './styles.css'

const Dashboard = () => {
  const [assets, setAssets] = useState([])

  useEffect(() => {
    API.get('/assets').then(res => setAssets(res.data))
  }, [])

  return (
    <div className="container">
      <Navbar />
      <h1>Dashboard</h1>

      <div className="card-container">
        {assets.map(item => (
          <div className="card" key={item.id}>
            <p><b>Name:</b> {item.name}</p>
            <p><b>Type:</b> {item.type}</p>
            <p><b>Qty:</b> {item.quantity}</p>
            <p><b>Base:</b> {item.base}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Dashboard