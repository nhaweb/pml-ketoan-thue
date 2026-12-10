import fs from 'node:fs'
import path from 'node:path'

function scanVerifiedFlags(filePath) {
  if (!fs.existsSync(filePath)) return []
  const content = fs.readFileSync(filePath, 'utf8')
  const lines = content.split(/\r?\n/)
  const matches = []
  lines.forEach((line, idx) => {
    if (line.includes('verified: false')) {
      matches.push({ file: path.relative(process.cwd(), filePath), line: idx + 1, text: line.trim() })
    }
  })
  return matches
}

const targets = [
  'content/site.ts',
  'content/about.ts',
  'content/pricing.ts',
  'content/commitments.ts',
  'content/proof.ts',
  'content/legal/privacy.ts',
  'lib/tax/rules.ts',
  'lib/tax/deadlines.ts',
]

const findings = targets.flatMap((t) => scanVerifiedFlags(path.join(process.cwd(), t)))

if (findings.length > 0) {
  console.warn(`\n[AnTinTax] Cảnh báo: còn ${findings.length} mục placeholder (verified: false):`)
  for (const item of findings) {
    console.warn(`  - ${item.file}:${item.line} -> ${item.text}`)
  }
  console.warn('[AnTinTax] Build vẫn tiếp tục; hãy xác nhận trước khi go-live.\n')
} else {
  console.info('[AnTinTax] Không còn mục verified: false.')
}
