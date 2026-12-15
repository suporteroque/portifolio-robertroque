import { Route, Routes } from 'react-router-dom'
import DemoLayout from '@/layouts/DemoLayout'
import MainLayout from '@/layouts/MainLayout'
import About from '@/pages/About'
import Contact from '@/pages/Contact'
import Demo from '@/pages/Demo'
import Home from '@/pages/Home'
import NotFound from '@/pages/NotFound'
import ProjectDetail from '@/pages/ProjectDetail'
import Projects from '@/pages/Projects'
import Technologies from '@/pages/Technologies'

export default function App() {
  return (
    <Routes>
      <Route path="demo/:slug" element={<DemoLayout />}>
        <Route index element={<Demo />} />
      </Route>
      <Route element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="sobre" element={<About />} />
        <Route path="projetos" element={<Projects />} />
        <Route path="projetos/:slug" element={<ProjectDetail />} />
        <Route path="tecnologias" element={<Technologies />} />
        <Route path="contato" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
