import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { LanguageProvider } from './context/LanguageContext'
import ErrorBoundary from './components/ErrorBoundary'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import ProjectDetail from './pages/ProjectDetail'
import WhatIfAnalysis from './pages/WhatIfAnalysis'
import Login from './pages/Login'
import Chatbot from './components/Chatbot'

function App() {
  return (
    <ErrorBoundary>
      <LanguageProvider>
        <Router>
          <div className="min-h-screen bg-gray-50">
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/" element={<Layout />}>
                <Route index element={<Dashboard />} />
                <Route path="project/:id" element={<ProjectDetail />} />
                <Route path="what-if" element={<WhatIfAnalysis />} />
              </Route>
            </Routes>
            <Chatbot />
          </div>
        </Router>
      </LanguageProvider>
    </ErrorBoundary>
  )
}

export default App