import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'

import type { Evento } from '../types'
import styles from './EventModal.module.css'

export interface EventoFormData {
  nome: string
  data: string
  localizacao: string
  imagem: string
}

interface EventModalProps {
  aberto: boolean
  modo: 'criar' | 'editar'
  evento?: Evento
  salvar: (dados: EventoFormData) => void
  fechar: () => void
}

export function EventModal({ aberto, modo, evento, salvar, fechar }: EventModalProps) {
  const [nome, setNome] = useState('')
  const [data, setData] = useState('')
  const [localizacao, setLocalizacao] = useState('')
  const [imagem, setImagem] = useState('')

  useEffect(() => {
    if (!aberto) return
    setNome(evento?.nome ?? '')
    setData(evento?.data ?? '')
    setLocalizacao(evento?.localizacao ?? '')
    setImagem(evento?.imagem ?? '')
  }, [aberto, evento])

  if (!aberto) return null

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    salvar({ nome, data, localizacao, imagem })
  }

  const titulo = modo === 'criar' ? 'Adicionar Evento' : 'Editar Evento'

  return (
    <div className={styles.overlay} onClick={fechar}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <h2 className={styles.titulo}>{titulo}</h2>

        <form className={styles.formulario} onSubmit={onSubmit}>
          {modo === 'criar' && (
            <label className={styles.campo}>
              <span className={styles.rotulo}>Nome do evento</span>
              <input
                className={styles.input}
                type="text"
                required
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                placeholder="Ex.: Hackathon Neki"
              />
            </label>
          )}

          <label className={styles.campo}>
            <span className={styles.rotulo}>Data</span>
            <input
              className={styles.input}
              type="date"
              required
              value={data}
              onChange={(e) => setData(e.target.value)}
            />
          </label>

          <label className={styles.campo}>
            <span className={styles.rotulo}>Localização</span>
            <input
              className={styles.input}
              type="text"
              required
              value={localizacao}
              onChange={(e) => setLocalizacao(e.target.value)}
              placeholder="Ex.: São Paulo - SP"
            />
          </label>

          {modo === 'criar' && (
            <label className={styles.campo}>
              <span className={styles.rotulo}>Imagem (URL)</span>
              <input
                className={styles.input}
                type="text"
                value={imagem}
                onChange={(e) => setImagem(e.target.value)}
                placeholder="https://..."
              />
            </label>
          )}

          <div className={styles.acoes}>
            <button type="submit" className={styles.botaoSalvar}>
              Salvar
            </button>
            <button type="button" className={styles.botaoCancelar} onClick={fechar}>
              Cancelar
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
