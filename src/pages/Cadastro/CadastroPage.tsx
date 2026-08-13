import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'

import { cadastrar } from '../../api/auth'
import styles from './CadastroPage.module.css'

export function CadastroPage() {
  const navigate = useNavigate()

  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [confirmarSenha, setConfirmarSenha] = useState('')
  const [erro, setErro] = useState<string | null>(null)
  const [sucesso, setSucesso] = useState(false)
  const [carregando, setCarregando] = useState(false)

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setErro(null)

    if (senha !== confirmarSenha) {
      setErro('As senhas não coincidem.')
      return
    }

    setCarregando(true)
    try {
      await cadastrar({ nome, email, senha })
      setSucesso(true)
    } catch (err) {
      setErro(err instanceof Error ? err.message : 'Não foi possível cadastrar.')
    } finally {
      setCarregando(false)
    }
  }

  if (sucesso) {
    return (
      <main className={styles.pagina}>
        <section className={styles.cartao}>
          <h1 className={styles.tituloSucesso}>Cadastro realizado!</h1>
          <p className={styles.textoSucesso}>
            Sua conta foi criada com sucesso. Agora é só entrar.
          </p>
          <button
            type="button"
            className={styles.botaoEntrar}
            onClick={() => navigate('/login')}
          >
            Ir para o login
          </button>
        </section>
      </main>
    )
  }

  return (
    <main className={styles.pagina}>
      <section className={styles.cartao}>
        <h1 className={styles.titulo}>Cadastrar Administrador</h1>

        <form className={styles.formulario} onSubmit={onSubmit}>
          <label className={styles.campo}>
            <span className={styles.rotulo}>Nome do Administrador</span>
            <input
              className={styles.input}
              type="text"
              required
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              placeholder="Seu nome"
            />
          </label>

          <label className={styles.campo}>
            <span className={styles.rotulo}>Email</span>
            <input
              className={styles.input}
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="voce@neki.com"
            />
          </label>

          <label className={styles.campo}>
            <span className={styles.rotulo}>Senha</span>
            <input
              className={styles.input}
              type="password"
              required
              autoComplete="new-password"
              minLength={6}
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              placeholder="Mínimo 6 caracteres"
            />
          </label>

          <label className={styles.campo}>
            <span className={styles.rotulo}>Confirmar Senha</span>
            <input
              className={styles.input}
              type="password"
              required
              autoComplete="new-password"
              value={confirmarSenha}
              onChange={(e) => setConfirmarSenha(e.target.value)}
              placeholder="Repita a senha"
            />
          </label>

          {erro && <p className={styles.erro}>{erro}</p>}

          <button type="submit" className={styles.botaoCadastrar} disabled={carregando}>
            {carregando ? 'Cadastrando...' : 'Cadastrar'}
          </button>
        </form>

        <p className={styles.rodape}>
          Já tem conta?{' '}
          <Link className={styles.linkLogin} to="/login">
            Entrar
          </Link>
        </p>
      </section>
    </main>
  )
}
