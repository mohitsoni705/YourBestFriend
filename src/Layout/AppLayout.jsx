import React from 'react'
import Header from './Header'
import LeftNav from './LeftNav'
import Home from '../Pages/Home'

const AppLayout = () => {
  return (
    <div className="flex flex-col h-screen overflow-hidden bg-gray-50">
      {/* Header Section */}
      <Header />

      {/* Main Content Area */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside className="bg-white shadow-md overflow-y-auto hidden md:block">
              <LeftNav />
        </aside>

        {/* Main Page Content */}
        <main className="flex-1 overflow-y-auto px-4 py-6 md:px-8 md:py-10">
          <Home />
        </main>
      </div>
    </div>
  )
}

export default AppLayout
