import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout'
import HomePage from './pages/HomePage'
import PaymentSourcePage from './pages/PaymentSourcePage'
import APAutomationPage from './pages/APAutomationPage'
import ScanBasedTradingPage from './pages/ScanBasedTradingPage'
import HospitalityPage from './pages/HospitalityPage'
import RetailPage from './pages/RetailPage'
import LeadershipPage from './pages/LeadershipPage'
import ContactPage from './pages/ContactPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/products/paymentsource" element={<PaymentSourcePage />} />
          <Route path="/products/ap-automation" element={<APAutomationPage />} />
          <Route path="/products/scan-based-trading" element={<ScanBasedTradingPage />} />
          <Route path="/industries/hospitality" element={<HospitalityPage />} />
          <Route path="/industries/retail" element={<RetailPage />} />
          <Route path="/company/leadership" element={<LeadershipPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
