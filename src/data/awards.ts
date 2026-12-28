export interface Award {
  id: string
  edition: 'MEIRA 2022' | 'MEIRA 2023' | 'MEIRA 2024'
  reportYear: number
  company: string
  place: '1st' | '2nd' | '3rd'
  kind: 'digital' | 'print'
  category: 'Large-Cap' | 'Mid-Cap' | 'Small-Cap'
  proofUrl: string
  projectId?: string
}

/** Set to false to hide every print award across the site. */
export const SHOW_PRINT_AWARDS: boolean = false

const MEIRA_2022 = 'https://meira.me/2022-meira-ir-awards-winners/'
const ZAWYA_2023 =
  'https://www.zawya.com/en/press-release/events-and-conferences/top-regional-investor-relations-professionals-and-listed-companies-recognised-f40wyldw'
const MEIRA_2024 = 'https://meira.me/2024-meira-ir-awards-winners/'

const allAwards: Award[] = [
  { id: 'riyad-2021-print', edition: 'MEIRA 2022', reportYear: 2021, company: 'Riyad Bank', place: '1st', kind: 'print', category: 'Large-Cap', proofUrl: MEIRA_2022, projectId: 'riyad-2021' },
  { id: 'riyad-2021-digital', edition: 'MEIRA 2022', reportYear: 2021, company: 'Riyad Bank', place: '2nd', kind: 'digital', category: 'Large-Cap', proofUrl: MEIRA_2022, projectId: 'riyad-2021' },
  { id: 'almarai-2021-print', edition: 'MEIRA 2022', reportYear: 2021, company: 'Almarai', place: '3rd', kind: 'print', category: 'Large-Cap', proofUrl: MEIRA_2022, projectId: 'almarai-2021' },
  { id: 'riyad-2022-print', edition: 'MEIRA 2023', reportYear: 2022, company: 'Riyad Bank', place: '2nd', kind: 'print', category: 'Large-Cap', proofUrl: ZAWYA_2023, projectId: 'riyad-2022' },
  { id: 'riyad-2022-digital', edition: 'MEIRA 2023', reportYear: 2022, company: 'Riyad Bank', place: '3rd', kind: 'digital', category: 'Large-Cap', proofUrl: ZAWYA_2023, projectId: 'riyad-2022' },
  { id: 'eand-2023-digital', edition: 'MEIRA 2024', reportYear: 2023, company: 'e&', place: '1st', kind: 'digital', category: 'Large-Cap', proofUrl: MEIRA_2024, projectId: 'etisalat-2023' },
  { id: 'mobily-2023-digital', edition: 'MEIRA 2024', reportYear: 2023, company: 'Mobily', place: '2nd', kind: 'digital', category: 'Mid-Cap', proofUrl: MEIRA_2024, projectId: 'mobily-2023' },
  { id: 'almarai-2023-digital', edition: 'MEIRA 2024', reportYear: 2023, company: 'Almarai', place: '3rd', kind: 'digital', category: 'Large-Cap', proofUrl: MEIRA_2024, projectId: 'almarai-2023' },
  { id: 'baladna-2023-digital', edition: 'MEIRA 2024', reportYear: 2023, company: 'Baladna', place: '3rd', kind: 'digital', category: 'Small-Cap', proofUrl: MEIRA_2024 },
]

export const awards = allAwards.filter((a) => SHOW_PRINT_AWARDS || a.kind !== 'print')

export const kindLabel = (kind: Award['kind']) => (kind === 'digital' ? 'Digital' : 'Print')
