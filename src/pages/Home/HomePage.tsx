import { useCallback, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

import { criarEvento, atualizarEvento, excluirEvento, listarEventos } from '../../api/eventos'
import { EventCard } from '../../components/EventCard'
import { EventModal } from '../../components/EventModal'
import type { EventoFormData } from '../../components/EventModal'
import { useAuth } from '../../context/auth'
import type { Evento } from '../../types'
import styles from './HomePage.module.css'

export function HomePage() {
  const { token, nome, sair } = useAuth()
  const navigate = useNavigate()

  const [eventos, setEventos] = useState<Evento[]>([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState<string | null>(null)

  const [modalAberto, setModalAberto] = useState(false)
  const [modo, setModo] = useState<'criar' | 'editar'>('criar')
  const [eventoEditando, setEventoEditando] = useState<Evento | null>(null)

  const carregarEventos = useCallback(async () => {
    if (!token) return
    setCarregando(true)
    setErro(null)
    try {
      setEventos(await listarEventos(token))
    } catch (err) {
      if (err instanceof Error && 'status' in err && (err as { status: number }).status === 401) {
        sair()
        navigate('/login', { replace: true })
        return
      }
      setErro(err instanceof Error ? err.message : 'Não foi possível carregar os eventos.')
    } finally {
      setCarregando(false)
    }
  }, [token, sair, navigate])

  useEffect(() => {
    if (!token) {
      navigate('/login', { replace: true })
      return
    }
    carregarEventos()
  }, [token, navigate, carregarEventos])

  function abrirCriar() {
    setModo('criar')
    setEventoEditando(null)
    setModalAberto(true)
  }

  function abrirEditar(evento: Evento) {
    setModo('editar')
    setEventoEditando(evento)
    setModalAberto(true)
  }

  async function salvar(dados: EventoFormData) {
    if (!token) return
    try {
      if (modo === 'criar') {
        await criarEvento(token, dados)
      } else if (eventoEditando) {
        await atualizarEvento(token, eventoEditando.id, {
          data: dados.data,
          localizacao: dados.localizacao,
        })
      }
      setModalAberto(false)
      await carregarEventos()
    } catch (err) {
      setErro(err instanceof Error ? err.message : 'Não foi possível salvar o evento.')
    }
  }

  async function excluir(evento: Evento) {
    if (!token) return
    const confirmado = window.confirm(`Excluir o evento "${evento.nome}"?`)
    if (!confirmado) return

    try {
      await excluirEvento(token, evento.id)
      await carregarEventos()
    } catch (err) {
      setErro(err instanceof Error ? err.message : 'Não foi possível excluir o evento.')
    }
  }

  function sairDaConta() {
    sair()
    navigate('/login', { replace: true })
  }

  return (
    <div className={styles.pagina}>
      <header className={styles.cabecalho}>
        <h1 className={styles.titulo}>Meus Eventos</h1>
        <div className={styles.usuario}>
          <span className={styles.nome}>{nome ?? 'Administrador'}</span>
          <button type="button" className={styles.botaoSair} onClick={sairDaConta}>
            Sair
          </button>
        </div>
      </header>

      <main className={styles.conteudo}>
        <div className={styles.barraAcoes}>
          <button type="button" className={styles.botaoAdicionar} onClick={abrirCriar}>
            + Adicionar Evento
          </button>
        </div>

        {erro && <p className={styles.erro}>{erro}</p>}

        {carregando ? (
          <p className={styles.estado}>Carregando eventos...</p>
        ) : eventos.length === 0 ? (
          <p className={styles.estado}>Nenhum evento cadastrado ainda.</p>
        ) : (
          <div className={styles.grid}>
            {eventos.map((evento) => (
              <EventCard
                key={evento.id}
                evento={evento}
                onEditar={abrirEditar}
                onExcluir={excluir}
              />
            ))}
          </div>
        )}
      </main>

      <EventModal
        aberto={modalAberto}
        modo={modo}
        evento={eventoEditando ?? undefined}
        salvar={salvar}
        fechar={() => setModalAberto(false)}
      />
    </div>
  )
}
