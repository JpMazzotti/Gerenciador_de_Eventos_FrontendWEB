import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'

import { useAuth } from '../../context/auth'
import styles from './LoginPage.module.css'

export function LoginPage() {
  const { entrar, credenciaisSalvas, token } = useAuth()
  const navigate = useNavigate()

  const [email, setEmail] = useState(credenciaisSalvas?.email ?? '')
  const [senha, setSenha] = useState(credenciaisSalvas?.senha ?? '')
  const [gravarSenha, setGravarSenha] = useState(Boolean(credenciaisSalvas))
  const [erro, setErro] = useState<string | null>(null)
  const [carregando, setCarregando] = useState(false)

  useEffect(() => {
    if (token) {
      navigate('/home', { replace: true })
    }
  }, [token, navigate])

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setErro(null)
    setCarregando(true)

    try {
      await entrar(email, senha, gravarSenha)
    } catch (err) {
      setErro(err instanceof Error ? err.message : 'Não foi possível entrar.')
    } finally {
      setCarregando(false)
    }
  }

  return (
    <main className={styles.pagina}>
      <section className={styles.cartao}>
        <h1 className={styles.titulo}>Gerenciador de Eventos</h1>
        <p className={styles.subtitulo}>Acesse com sua conta de administrador</p>

        <form className={styles.formulario} onSubmit={onSubmit}>
          <label className={styles.campo}>
            <span className={styles.rotulo}>Email do Administrador</span>
            <input
              className={styles.input}
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@neki.com"
            />
          </label>

          <label className={styles.campo}>
            <span className={styles.rotulo}>Senha</span>
            <input
              className={styles.input}
              type="password"
              required
              autoComplete="current-password"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              placeholder="••••••••"
            />
          </label>

          <label className={styles.gravarSenha}>
            <input
              type="checkbox"
              checked={gravarSenha}
              onChange={(e) => setGravarSenha(e.target.checked)}
            />
            <span>Gravar Senha</span>
          </label>

          {erro && <p className={styles.erro}>{erro}</p>}

          <button type="submit" className={styles.botaoEntrar} disabled={carregando}>
            {carregando ? 'Entrando...' : 'Entrar'}
          </button>
        </form>

        <p className={styles.rodape}>
          Não tem conta?{' '}
          <Link className={styles.linkCadastro} to="/cadastro">
            Cadastrar-se
          </Link>
        </p>
      </section>
    </main>
  )
}
