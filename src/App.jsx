import { AppProvider, useApp } from './context/AppContext'
import { DataProvider } from './context/DataContext'
import Toast from './components/layout/Toast'

import Dashboard from './components/pages/Dashboard'
import VenueAllocation from './components/pages/VenueAllocation'
import FacultyAllocation from './components/pages/FacultyAllocation'
import StudentManagement from './components/pages/StudentManagement'
import Approvals from './components/pages/Approvals'
import PSSlots from './components/pages/PSSlots'
import PBLSlots from './components/pages/PBLSlots'
import Reports from './components/pages/Reports'
import Settings from './components/pages/Settings'
import Notifications from './components/pages/Notifications'

const pageMap = {
  'dashboard': <Dashboard />,
  'venue-allocation': <VenueAllocation />,
  'faculty-allocation': <FacultyAllocation />,
  'students': <StudentManagement />,
  'approvals': <Approvals />,
  'ps-slots': <PSSlots />,
  'pbl-slots': <PBLSlots />,
  'reports': <Reports />,
  'settings': <Settings />,
  'notifications': <Notifications />,
}

function AppInner() {
  const { currentPage } = useApp()
  return (
    <>
      {pageMap[currentPage] || <Dashboard />}
      <Toast />
    </>
  )
}

export default function App() {
  return (
    <AppProvider>
      <DataProvider>
        <AppInner />
      </DataProvider>
    </AppProvider>
  )
}
