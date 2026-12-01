import { readFileSync } from 'fs'
import { join } from 'path'

export const runtime = 'nodejs'

const VALID_CODES = new Set(['LMDS','LMDP','LMNS','LMNP','LBNS','LBNP','FMDS','FMDP','FMNS','FMNP','FBNS','FBNP'])

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const typeCode = searchParams.get('type') ?? ''

  const code = VALID_CODES.has(typeCode) ? typeCode : 'FBNP'

  try {
    const filePath = join(process.cwd(), 'public', 'og', `${code}.png`)
    const data = readFileSync(filePath)
    return new Response(data, {
      headers: {
        'Content-Type': 'image/png',
        'Cache-Control': 'public, max-age=31536000, immutable',
      },
    })
  } catch {
    return new Response('Not found', { status: 404 })
  }
}
