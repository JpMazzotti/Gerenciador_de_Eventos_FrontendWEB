import { Navigate, Route } from 'react-router-dom'

import { CadastroPage } from '../pages/Cadastro/CadastroPage'
import { LoginPage } from '../pages/Login/LoginPage'

export function PublicRoutes() {
  return (
    <>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/cadastro" element={<CadastroPage />} />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </>
  )
}
