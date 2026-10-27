
import { Outlet } from 'react-router'
import Sidebar from '../components/Sidebar.jsx'
import '../App.css'

function MainLayout() {
  return (
    <div className="main-layout">
      <Sidebar />

      <div className="main-content">
        <Outlet />
      </div>
    </div>
  )
}

export default MainLayout
