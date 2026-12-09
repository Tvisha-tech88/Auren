import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { ScrollAtmosphereProvider } from './engine/ScrollAtmosphereContext'
import Navbar from './components/Navbar'
import ExperiencePage from './pages/ExperiencePage'
import DashboardPage from './pages/DashboardPage'

export default function App() {
  return (
    <BrowserRouter>
      <ScrollAtmosphereProvider>
        <Navbar />
        <Routes>
          <Route path="/" element={<ExperiencePage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
        </Routes>
      </ScrollAtmosphereProvider>
    </BrowserRouter>
  )
}
