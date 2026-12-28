import { Award as AwardIcon } from 'lucide-react'
import { kindLabel, type Award } from '../../data/awards'

export function AwardPills({ awards }: { awards?: Award[] }) {
  if (!awards?.length) return null
  // Card shows the two best: by place, digital first on a tie. The Awards section lists all.
  const shown = [...awards]
    .sort((a, b) => a.place.localeCompare(b.place) || a.kind.localeCompare(b.kind))
    .slice(0, 2)
  return (
    <ul className="mt-2 flex list-none flex-col items-start gap-1.5 p-0">
      {shown.map((award) => {
        const text = `${award.edition} · ${award.place} place · Best ${kindLabel(award.kind)} Annual Report`
        return (
          <li key={award.id}>
            <a
              href={award.proofUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${text}. Opens the source in a new tab`}
              className="award-pill"
            >
              <AwardIcon size={14} className="mt-[1px] shrink-0" aria-hidden />
              <span>{text}</span>
            </a>
          </li>
        )
      })}
    </ul>
  )
}
