import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { ErrorBoundary } from './components/common/ErrorBoundary'
import NetworkStatusIndicator from './components/common/NetworkStatusIndicator'
import PageTransition from './components/common/PageTransition'
import Header from './components/common/Header'
import Footer from './components/common/Footer'
import HomePage from './pages/HomePage'
import RecommendationPage from './pages/RecommendationPage'
import ResultPage from './pages/ResultPage'
import ComparisonPage from './pages/ComparisonPage'

function App() {
  return (
    <ErrorBoundary>
      <Router>
        <div className="min-h-screen flex flex-col">
          <NetworkStatusIndicator />
          <Header />
          <main className="flex-1">
            <PageTransition type="slideUp" duration={300}>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/recommendation" element={<RecommendationPage />} />
                <Route path="/result/:id" element={<ResultPage />} />
                <Route path="/comparison" element={<ComparisonPage />} />
              </Routes>
            </PageTransition>
          </main>
          <Footer />
        </div>
      </Router>
    </ErrorBoundary>
  )
}

export default App