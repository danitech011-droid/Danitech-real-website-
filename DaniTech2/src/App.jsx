import { Route, Routes } from 'react-router-dom'
import Home from './Home'
import Admin from './Admin'
import DowealthHR from './DowealthHR'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/admin" element={<Admin />} />
      <Route path="/dowealth-hr" element={<DowealthHR />} />
    </Routes>
  )
}
