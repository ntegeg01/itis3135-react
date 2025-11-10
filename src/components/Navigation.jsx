function Navigation({ currentPage, setCurrentPage }) {
  return (
    <nav className="main-nav">
      <ul>
        <li>
          <button 
            className={currentPage === 'home' ? 'active' : ''}
            onClick={() => setCurrentPage('home')}
          >
            Home
          </button>
        </li>
        <li>
          <button 
            className={currentPage === 'introduction' ? 'active' : ''}
            onClick={() => setCurrentPage('introduction')}
          >
            Introduction
          </button>
        </li>
        <li>
          <button 
            className={currentPage === 'contract' ? 'active' : ''}
            onClick={() => setCurrentPage('contract')}
          >
            Contract
          </button>
        </li>
      </ul>
    </nav>
  )
}

export default Navigation