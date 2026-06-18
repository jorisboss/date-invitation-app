import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Home, Admin } from './pages'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/admin" element={<Admin />} />
      </Routes>
    </Router>
  )
}

export default App
