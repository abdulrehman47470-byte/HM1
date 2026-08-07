import { Suspense, lazy } from 'react'
import { Routes, Route } from 'react-router'
import ScrollToTop from './components/ScrollToTop'
import SmoothScroll from './components/SmoothScroll'
import { Spinner } from './components/ui/spinner'
import Home from './pages/Home'

const About = lazy(() => import('./pages/About'))
const Approach = lazy(() => import('./pages/Approach'))
const Mission = lazy(() => import('./pages/Mission'))
const FoundingMembers = lazy(() => import('./pages/FoundingMembers'))
const Waitlist = lazy(() => import('./pages/Waitlist'))
const FAQ = lazy(() => import('./pages/FAQ'))
const Contact = lazy(() => import('./pages/Contact'))
const NotFound = lazy(() => import('./pages/NotFound'))

function RouteFallback() {
  return (
    <div className="w-full min-h-screen flex items-center justify-center bg-mosaic-cream">
      <Spinner className="size-8 text-mosaic-purple" />
    </div>
  )
}

export default function App() {
  return (
    <>
      <SmoothScroll />
      <ScrollToTop />
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/approach" element={<Approach />} />
          <Route path="/mission" element={<Mission />} />
          <Route path="/founding-members" element={<FoundingMembers />} />
          <Route path="/waitlist" element={<Waitlist />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </>
  )
}
