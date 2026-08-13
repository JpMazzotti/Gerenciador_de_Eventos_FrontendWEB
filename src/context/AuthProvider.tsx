import { useCallback, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'

import { login as apiLogin } from '../api/auth'
import type { LoginResponse } from '../types'
import { AuthContext } from './auth'
import type { CredenciaisSalvas } from './auth'

const AUTH_KEY = 'gerenciador.auth'
const CREDENCIAIS_KEY = 'gerenciador.credenciais'

function lerAuth(): LoginResponse | null {
  const raw = localStorage.getItem(AUTH_KEY)
  if (!raw) return null
  try {
    return JSON.parse(raw) as LoginResponse
  } catch {
    return null
  }
}

function lerCredenciaisSalvas(): CredenciaisSalvas | null {
  const raw = localStorage.getItem(CREDENCIAIS_KEY)
  if (!raw) return null
  try {
    return JSON.parse(raw) as CredenciaisSalvas
  } catch {
    return null
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [auth, setAuth] = useState<LoginResponse | null>(lerAuth)
  const [credenciaisSalvas, setCredenciaisSalvas] = useState<CredenciaisSalvas | null>(lerCredenciaisSalvas)

  useEffect(() => {
    if (auth) {
      localStorage.setItem(AUTH_KEY, JSON.stringify(auth))
    } else {
      localStorage.removeItem(AUTH_KEY)
    }
  }, [auth])

  const entrar = useCallback(async (email: string, senha: string, gravarSenha: boolean) => {
    const resposta = await apiLogin({ email, senha })
    setAuth(resposta)

    if (gravarSenha) {
      localStorage.setItem(CREDENCIAIS_KEY, JSON.stringify({ email, senha }))
      setCredenciaisSalvas({ email, senha })
    } else {
      localStorage.removeItem(CREDENCIAIS_KEY)
      setCredenciaisSalvas(null)
    }
  }, [])

  const sair = useCallback(() => {
    setAuth(null)
  }, [])

  const value = useMemo(() => ({
    token: auth?.token ?? null,
    nome: auth?.nome ?? null,
    email: auth?.email ?? null,
    credenciaisSalvas,
    entrar,
    sair,
  }), [auth, credenciaisSalvas, entrar, sair])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
