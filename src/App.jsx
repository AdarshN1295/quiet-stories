import { Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage.jsx'
import AboutPage from './pages/AboutPage.jsx'
import NotesPage from './pages/NotesPage.jsx'
import StoriesPage from './pages/StoriesPage.jsx'
import StoryPage from './pages/StoryPage.jsx'
import SayHelloPage from './pages/SayHelloPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'
import AdminPortal from './admin/AdminPortal.jsx'

function App() {
  if (window.location.hostname.startsWith('admin.')) {
    return <Routes><Route path="*" element={<AdminPortal base="" />} /></Routes>
  }

  return (
    <Routes>
      <Route path="login" element={<AdminPortal base="/admin" loginOnly />} />
      <Route path="admin/*" element={<AdminPortal base="/admin" />} />
      <Route path="/" element={<HomePage />} />
      <Route path="stories" element={<StoriesPage />} />
      <Route path="stories/:no" element={<StoryPage />} />
      <Route path="about" element={<AboutPage />} />
      <Route path="notes" element={<NotesPage />} />
      <Route path="say-hello" element={<SayHelloPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}

export default App
