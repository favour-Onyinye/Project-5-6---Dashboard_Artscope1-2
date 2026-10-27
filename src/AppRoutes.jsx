import { Routes, Route } from 'react-router'

import App from './App.jsx'
import ArtworkDetail from './pages/ArtworkDetail.jsx'
import MainLayout from './layouts/MainLayout.jsx'

function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<App />} />

        <Route
          path="/artwork/:id"
          element={<ArtworkDetail />}
        />
      </Route>
    </Routes>
  )
}

export default AppRoutes

