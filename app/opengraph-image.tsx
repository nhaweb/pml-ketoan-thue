import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'

export const alt = 'An Tín Tax — Kế toán thuế trọn gói cho doanh nghiệp'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function OpenGraphImage() {
  const image = await readFile(join(process.cwd(), 'public/images/accounting-desk.png'))
  const imageSource = `data:image/png;base64,${image.toString('base64')}`

  return new ImageResponse(
    <div style={{ display: 'flex', width: '100%', height: '100%', background: '#0B2545', color: 'white' }}>
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', width: '56%', padding: '64px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, color: '#5EEAD4', fontSize: 22, fontWeight: 700, letterSpacing: 2 }}>AN TÍN TAX</div>
        <div style={{ display: 'flex', marginTop: 28, fontSize: 56, fontWeight: 800, lineHeight: 1.12 }}>Kế toán thuế trọn gói</div>
        <div style={{ display: 'flex', marginTop: 18, color: '#D7E4F0', fontSize: 25 }}>Minh bạch · Đồng hành · An tâm</div>
      </div>
      <div style={{ display: 'flex', width: '44%', overflow: 'hidden' }}>
        <img src={imageSource} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </div>
    </div>,
    { ...size },
  )
}
