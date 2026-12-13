// Deret 3 bintang; `animasi` membuat bintang yang didapat muncul satu per satu.
export function Bintang({
  jumlah,
  ukuran = 'kecil',
  animasi = false,
}: {
  jumlah: number
  ukuran?: 'kecil' | 'besar'
  animasi?: boolean
}) {
  return (
    <span className={`bintang bintang-${ukuran}`} role="img" aria-label={`${jumlah} dari 3 bintang`}>
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className={`${i < jumlah ? 'nyala' : 'redup'} ${animasi && i < jumlah ? 'muncul-bintang' : ''}`}
          style={animasi ? { animationDelay: `${0.25 + i * 0.35}s` } : undefined}
        >
          ★
        </span>
      ))}
    </span>
  )
}
