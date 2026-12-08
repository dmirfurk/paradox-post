import { useId } from 'react'
import { damgaTarihiBicimle } from '../Utils/bicim.js'

/**
 * teslim edilen mektubun pulunu iptal eden posta damgasi
 */
export function PostaDamgasi({ evren, tarih, canlandir = false, sinif = '' }) {
  const yolKimligi = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const ustYay = `damga-ust-${yolKimligi}`
  const altYay = `damga-alt-${yolKimligi}`

  const hareket = canlandir
    ? 'motion-safe:animate-damga-basis motion-reduce:-rotate-12 motion-reduce:opacity-85'
    : '-rotate-12 opacity-85'

  return (
    <svg
      viewBox="0 0 200 110"
      className={`text-lacivert mix-blend-multiply ${hareket} ${sinif}`}
      aria-hidden="true"
    >
      <defs>
        <path id={ustYay} d="M108 55a37 37 0 0 1 74 0" />
        <path id={altYay} d="M101 55a44 44 0 0 0 88 0" />
      </defs>

      <g fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
        <path d="M2 30q6-5 12 0t12 0 12 0 12 0 12 0 12 0 12 0 12 0" />
        <path d="M2 46q6-5 12 0t12 0 12 0 12 0 12 0 12 0 12 0 12 0" />
        <path d="M2 62q6-5 12 0t12 0 12 0 12 0 12 0 12 0 12 0 12 0" />
        <path d="M2 78q6-5 12 0t12 0 12 0 12 0 12 0 12 0 12 0 12 0" />
        <circle cx="145" cy="55" r="51" strokeWidth="3" />
        <circle cx="145" cy="55" r="29" />
      </g>

      <g fill="currentColor" fontFamily="Archivo, sans-serif" fontWeight="800">
        <text fontSize="11" letterSpacing="1.4">
          <textPath href={`#${ustYay}`} startOffset="50%" textAnchor="middle">
            PARADOX POST
          </textPath>
        </text>
        <text fontSize="11" letterSpacing="1.4">
          <textPath href={`#${altYay}`} startOffset="50%" textAnchor="middle">
            {evren.ad}
          </textPath>
        </text>
        <text x="145" y="59" fontSize="12" textAnchor="middle" fontWeight="700">
          {damgaTarihiBicimle(tarih)}
        </text>
      </g>
    </svg>
  )
}
