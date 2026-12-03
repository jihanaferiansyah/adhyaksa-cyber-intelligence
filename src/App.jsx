import { useState } from 'react'
import Header from './components/Header.jsx'
import ModulePlaceholder from './components/ModulePlaceholder.jsx'
import Sidebar from './components/Sidebar.jsx'
import LookupPage from './pages/LookupPage.jsx'
import OverviewPage from './pages/OverviewPage.jsx'
import { showActionToast } from './utils/alerts.js'

export default function App() {
  const [active, setActive] = useState('Overview')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  function navigateTo(page) {
    setActive(page)
    showActionToast({
      icon: 'success',
      title: `${page} opened`,
      text: 'You are viewing this section.'
    })
  }

  function navigateToLookup() {
    navigateTo('Threat Lookup')
  }

  return (
    <div className="min-h-screen bg-[#07110d] text-white flex">
      <Sidebar
        active={active}
        onNavigate={navigateTo}
        isOpen={sidebarOpen}
        setIsOpen={setSidebarOpen}
      />

      <main className="flex-1 min-w-0">
        <Header
          active={active}
          onOpenSidebar={() => setSidebarOpen(true)}
        />

        <div className="p-5 md:p-8 max-w-[1600px] mx-auto">
          {active === 'Overview' ? (
            <OverviewPage onNavigate={navigateToLookup} />
          ) : active === 'Threat Lookup' ? (
            <LookupPage />
          ) : (
            <ModulePlaceholder
              active={active}
              onNavigate={navigateToLookup}
            />
          )}
        </div>
      </main>
    </div>
  )
}
