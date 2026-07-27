import { Route, Routes } from 'react-router-dom'
import { AppShell } from './components/AppShell'
import { AboutPage } from './pages/AboutPage'
import { AdminPage } from './pages/AdminPage'
import { B2BPage } from './pages/B2BPage'
import { CareersPage } from './pages/CareersPage'
import { ContactPage } from './pages/ContactPage'
import { EventsPage } from './pages/EventsPage'
import { ExperienceDetailPage } from './pages/ExperienceDetailPage'
import { ExperiencesPage } from './pages/ExperiencesPage'
import { HomePage } from './pages/HomePage'
import { TicketsPage } from './pages/TicketsPage'

function App() {
  return (
    <AppShell>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/gioi-thieu" element={<AboutPage />} />
        <Route path="/trai-nghiem" element={<ExperiencesPage />} />
        <Route path="/trai-nghiem/:slug" element={<ExperienceDetailPage />} />
        <Route path="/gia-ve" element={<TicketsPage />} />
        <Route path="/su-kien" element={<EventsPage />} />
        <Route path="/b2b" element={<B2BPage />} />
        <Route path="/lien-he" element={<ContactPage />} />
        <Route path="/tuyen-dung" element={<CareersPage />} />
        <Route path="/admin" element={<AdminPage />} />
      </Routes>
    </AppShell>
  )
}

export default App
