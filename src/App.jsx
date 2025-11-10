import { useState } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import Navigation from './components/Navigation'
import SecondaryMenu from './components/SecondaryMenu'
import Home from './pages/Home'
import Introduction from './pages/Introduction'
import Contract from './pages/Contract'
import './App.css'

function App() {
  const [currentPage, setCurrentPage] = useState('home')

  const renderPage = () => {
    switch(currentPage) {
      case 'home': return <Home />
      case 'introduction': return <Introduction />
      case 'contract': return <Contract />
      default: return <Home />
    }
  }

  return (
    <div className="app">
      <Header />
      <Navigation currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <SecondaryMenu />
      <main>
        {renderPage()}
      </main>
      <Footer />
    </div>
  )
}

export default App
