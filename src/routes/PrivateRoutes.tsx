import type { ReactNode } from 'react'
import { Navigate, Route } from 'react-router-dom'

import { useAuth } from '../context/auth'
import { HomePage } from '../pages/Home/HomePage'

function RotaProtegida({ children }: { children: ReactNode }) {
  const { token } = useAuth()

  if (!token) {
    return <Navigate to="/login" replace />
  }

  return <>{children}</>
}

export function PrivateRoutes() {
  return (
    <Route
      path="/home"
      element={
        <RotaProtegida>
          <HomePage />
        </RotaProtegida>
      }
    />
  )
}
