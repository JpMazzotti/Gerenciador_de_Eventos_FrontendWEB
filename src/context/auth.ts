import { createContext, useContext } from 'react'

export interface CredenciaisSalvas {
  email: string
  senha: string
}

export interface AuthContextValue {
  token: string | null
  nome: string | null
  email: string | null
  credenciaisSalvas: CredenciaisSalvas | null
  entrar: (email: string, senha: string, gravarSenha: boolean) => Promise<void>
  sair: () => void
}

export const AuthContext = createContext<AuthContextValue | undefined>(undefined)

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext)
  if (!ctx) {
    throw new Error('useAuth deve ser usado dentro de AuthProvider')
  }
  return ctx
}
