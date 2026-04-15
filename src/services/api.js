import axios from 'axios'

const API = axios.create({
  baseURL: 'https://kristalball-assignment-1-khwj.onrender.com/api'
})

export default API