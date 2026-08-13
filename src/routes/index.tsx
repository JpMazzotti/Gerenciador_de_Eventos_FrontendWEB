import { BrowserRouter, Routes } from 'react-router-dom'

import { PrivateRoutes } from './PrivateRoutes'
import { PublicRoutes } from './PublicRoutes'

export function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        {PublicRoutes()}
        {PrivateRoutes()}
      </Routes>
    </BrowserRouter>
  )
}
