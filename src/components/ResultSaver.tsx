'use client'

import { useEffect } from 'react'

interface Props {
  typeCode: string
  tags: string[]
  isSwitcher: boolean
}

export default function ResultSaver({ typeCode, tags, isSwitcher }: Props) {
  useEffect(() => {
    localStorage.setItem('smshindan_result', JSON.stringify({ typeCode, tags, isSwitcher }))
  }, [typeCode, tags, isSwitcher])
  return null
}
