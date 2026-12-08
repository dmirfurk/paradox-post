// her evrenin pulundaki cizim: sehir silueti, sarmasikli kemer, isik kulesi, yuzen ada
const CIZIMLER = {
  'E-001': (
    <>
      <path d="M2 46h56" />
      <path d="M6 46V22h10v24M18 46V12h12v34M32 46V18h9v28M43 46V26h11v20" />
      <path d="M24 12V4" />
      <path d="M21 17h2M26 17h2M21 22h2M26 22h2M21 27h2M26 27h2M21 32h2M26 32h2" />
      <path d="M9 27h4M9 32h4M9 37h4M35 23h3M35 28h3M35 33h3M46 31h5M46 36h5" />
      <circle cx="24" cy="3" r="1.4" fill="currentColor" stroke="none" />
    </>
  ),
  'E-002': (
    <>
      <path d="M2 46h56" />
      <path d="M13 46V25a17 17 0 0 1 34 0v21" />
      <path d="M21 46V26a9 9 0 0 1 18 0v20" />
      <path d="M15 40c4-1 3-6 7-8s3-8 8-9 7 3 11 0" />
      <path d="M22 32c-3.5.5-5.5-1.5-6-4 3.5-.5 5.5 1.5 6 4zM30 23c-1-3.5.5-6 3-7 1 3.5-.5 6-3 7zM41 23c3-2 6-1 7 1.5-3 2-6 1-7-1.5z" />
      <path d="M53 46v-8M53 41c-3 0-4.5-2-4.5-4 3 0 4.5 2 4.5 4zM53 39c3 0 4.5-2 4.5-4-3 0-4.5 2-4.5 4z" />
    </>
  ),
  'E-003': (
    <>
      <path d="M2 46h56" />
      <path d="M24 46l3-28h6l3 28" />
      <path d="M26.5 18v-7h7v7M25 11l5-5 5 5" />
      <path d="M25.6 31h8.8M24.8 38.5h10.4" />
      <path d="M22 12.5 9 8.5M22 15.5 9 19.5M38 12.5l13-4M38 15.5l13 4" />
      <path d="M4 46v-8h4v-3h3v11M47 46v-6h3v-4h3v10" />
      <path d="M13 28h0M47 26h0M17 35h0M54 31h0M8 23h0" strokeWidth="2.6" />
    </>
  ),
  'E-004': (
    <>
      <path d="M49 4.5a8.5 8.5 0 1 0 7.5 12.5A7 7 0 0 1 49 4.5z" />
      <path d="M12 28h28c-2 6-6.5 11.5-14 15.5C18.5 39.5 14 34 12 28z" />
      <path d="M22 28v-7" />
      <circle cx="22" cy="16" r="5.5" />
      <path d="M43 38h11c-1 2.5-2.5 4.5-5.5 6-3-1.5-4.5-3.5-5.5-6z" />
      <path d="M8 9h0M17 5h0M35 10h0M5 19h0M56 27h0" strokeWidth="2.6" />
      <path d="M8 33v5M5.5 35.5h5" />
    </>
  ),
}

export function EvrenCizimi({ kimlik, sinif = '' }) {
  return (
    <svg
      viewBox="0 0 60 48"
      className={sinif}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {CIZIMLER[kimlik] ?? null}
    </svg>
  )
}
