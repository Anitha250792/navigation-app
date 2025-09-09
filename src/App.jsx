import { Routes, Route } from 'react-router-dom'
import NavBar from './components/NavBar'
import Home from './pages/Home'
import Services from './pages/Services'
import Contact from './pages/Contact'


export default function App() {
return (
<div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
<NavBar />
<main className="max-w-4xl mx-auto p-6">
<Routes>
<Route path="/" element={<Home />} />
<Route path="/services" element={<Services />} />
<Route path="/contact" element={<Contact />} />
</Routes>
</main>
</div>
)
}