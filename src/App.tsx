import { Routes, Route } from 'react-router'
import ScrollToTop from './components/ScrollToTop'
import SmoothScroll from './components/SmoothScroll'
import Home from './pages/Home'
import About from './pages/About'
import Mission from './pages/Mission'
import FoundingMembers from './pages/FoundingMembers'
import Waitlist from './pages/Waitlist'
import FAQ from './pages/FAQ'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <>
      <SmoothScroll />
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/mission" element={<Mission />} />
        <Route path="/founding-members" element={<FoundingMembers />} />
        <Route path="/waitlist" element={<Waitlist />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  )
}
