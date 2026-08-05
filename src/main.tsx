import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import './index.css'
import { TRPCProvider } from "@/providers/trpc"
import SmoothScroll from '@/components/SmoothScroll'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <BrowserRouter>
    <TRPCProvider>
      <SmoothScroll />
      <App />
    </TRPCProvider>
  </BrowserRouter>,
)
