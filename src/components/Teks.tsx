import { Fragment } from 'react'

// Huruf Arab (termasuk harakat, ، dan ؟) beserta spasi di antaranya.
const HURUF_ARAB = '\\u0600-\\u06FF\\u0750-\\u077F\\uFB50-\\uFDFF\\uFE70-\\uFEFF'
const POTONGAN_ARAB = new RegExp(`[${HURUF_ARAB}](?:[${HURUF_ARAB}\\s]*[${HURUF_ARAB}])?`, 'g')

/**
 * Menampilkan teks yang mungkin bercampur huruf Arab. Setiap potongan Arab dibungkus <bdi dir="rtl">
 * agar tanda baca, angka, dan kurung di sekitarnya tidak ikut terbalik arahnya.
 */
export function Teks({ children }: { children: string }) {
  if (!/[؀-ۿ]/.test(children)) return <>{children}</>
  // Kalimat yang seluruhnya Arab (tanpa huruf Latin) ditampilkan utuh dari kanan ke kiri, supaya
  // titik, titik dua, dan tanda tanya di dalamnya ikut berada di posisi yang benar.
  if (!/[A-Za-z]/.test(children))
    return (
      <bdi dir="rtl" lang="ar" className="arab">
        {children}
      </bdi>
    )
  const hasil: React.ReactNode[] = []
  let akhir = 0
  for (const m of children.matchAll(POTONGAN_ARAB)) {
    const awal = m.index ?? 0
    if (awal > akhir) hasil.push(<Fragment key={`l${awal}`}>{children.slice(akhir, awal)}</Fragment>)
    hasil.push(
      <bdi key={`a${awal}`} dir="rtl" lang="ar" className="arab">
        {m[0]}
      </bdi>,
    )
    akhir = awal + m[0].length
  }
  if (akhir < children.length) hasil.push(<Fragment key="akhir">{children.slice(akhir)}</Fragment>)
  return <>{hasil}</>
}
