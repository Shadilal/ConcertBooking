import React from 'react'
import Header from '../components/header/Header'
import Footer from '../components/footer/Footer'
import { Outlet } from 'react-router-dom'
function root() {
    return (
       <div id="body" className="d-flex flex-column min-vh-100">
  {/* Header */}
  <header>
    <Header />
  </header>

  {/* Main Content */}
  <main className="flex-grow-1">
    <Outlet />
  </main>

  {/* Footer */}
  <footer>
    <Footer />
  </footer>
</div>

    )
}

export default root