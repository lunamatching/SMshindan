import Redis from 'ioredis'

let _instance: Redis | null = null

export function getRedis(): Redis {
  if (_instance && (_instance.status === 'ready' || _instance.status === 'connecting')) {
    return _instance
  }

  const url = process.env.REDIS_URL
  if (!url) throw new Error('REDIS_URL is not set')

  // TLS: rediss:// なら有効、redis:// なら無効
  const tls = url.startsWith('rediss://') ? { rejectUnauthorized: false } : undefined

  _instance = new Redis(url, {
    enableOfflineQueue: true,   // コールドスタート時にコマンドをキューイング
    connectTimeout: 10_000,
    commandTimeout: 15_000,
    maxRetriesPerRequest: 2,
    retryStrategy: (times) => {
      if (times > 3) return null  // 3回失敗で諦める
      return Math.min(times * 200, 2000)
    },
    tls,
  })

  _instance.on('error', (err) => {
    console.error('[redis] error:', err.message)
    // エラー後はインスタンスをリセットして次回再接続を試みる
    if (err.message.includes('timed out') || err.message.includes('ECONNREFUSED')) {
      _instance = null
    }
  })

  return _instance
}
