export function Koin({ ukuran = 20 }: { ukuran?: number }) {
  return (
    <svg className="koin" viewBox="0 0 24 24" width={ukuran} height={ukuran} aria-hidden="true">
      <circle cx="12" cy="13" r="10.5" fill="#b45309" />
      <circle cx="12" cy="11.5" r="10.5" fill="#facc15" />
      <circle cx="12" cy="11.5" r="7.8" fill="#fde047" stroke="#d97706" strokeWidth="1.4" />
      <path d="M12.0 6.8 L13.6 9.6 L16.8 10.3 L14.6 12.6 L14.9 15.8 L12.0 14.6 L9.1 15.8 L9.4 12.6 L7.2 10.3 L10.4 9.6 Z" fill="#d97706" />
    </svg>
  )
}
