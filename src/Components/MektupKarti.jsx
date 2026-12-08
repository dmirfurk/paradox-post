import { Link } from 'react-router'
import { Zarf } from './Zarf.jsx'

/**
 * posta kutusundaki zarf. zarfin tamami mektup sayfasina baglantilidir ve tiklaninca zarf acilir.
 */
export function MektupKarti({ mektup, ilerleme, eylemler }) {
  return (
    <article className="flex h-full flex-col">
      <Link to={`/mektup/${mektup.kimlik}`} state={{ ac: true }} className="group block flex-1 shadow-zarf">
        <Zarf mektup={mektup} ilerleme={ilerleme} />
      </Link>
      {eylemler && <div className="mt-3 flex gap-2">{eylemler}</div>}
    </article>
  )
}
