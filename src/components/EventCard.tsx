import type { Evento } from '../types'
import styles from './EventCard.module.css'

interface EventCardProps {
  evento: Evento
  onEditar: (evento: Evento) => void
  onExcluir: (evento: Evento) => void
}

export function EventCard({ evento, onEditar, onExcluir }: EventCardProps) {
  return (
    <article className={styles.card}>
      {evento.imagem ? (
        <img className={styles.imagem} src={evento.imagem} alt={evento.nome} />
      ) : (
        <div className={styles.semImagem}>Sem imagem</div>
      )}

      <div className={styles.corpo}>
        <h3 className={styles.titulo}>{evento.nome}</h3>
        <p className={styles.info}>
          <span className={styles.rotulo}>Data:</span> {evento.data}
        </p>
        <p className={styles.info}>
          <span className={styles.rotulo}>Local:</span> {evento.localizacao}
        </p>

        <div className={styles.acoes}>
          <button
            type="button"
            className={styles.botaoEditar}
            onClick={() => onEditar(evento)}
          >
            Editar
          </button>
          <button
            type="button"
            className={styles.botaoExcluir}
            onClick={() => onExcluir(evento)}
          >
            Excluir
          </button>
        </div>
      </div>
    </article>
  )
}
