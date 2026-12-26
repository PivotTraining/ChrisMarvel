'use client'

import { useEffect, useState } from 'react'

const KEY = 'gn-five-to-go'

export default function Yours({ prompts }: { prompts: string[] }) {
  const [answers, setAnswers] = useState<string[]>(() => prompts.map(() => ''))
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) || '[]')
      if (Array.isArray(saved)) setAnswers(prompts.map((_, i) => String(saved[i] || '')))
    } catch {}
  }, [prompts])
  const change = (i: number, value: string) => {
    const next = answers.map((a, j) => (j === i ? value : a))
    setAnswers(next)
    try {
      localStorage.setItem(KEY, JSON.stringify(next))
    } catch {}
  }
  return (
    <div className="gr-yours">
      {prompts.map((label, i) => (
        <div key={label}>
          <label htmlFor={`y${i}`}>{label}</label>
          <textarea id={`y${i}`} rows={2} value={answers[i]} onChange={(e) => change(i, e.target.value)} />
        </div>
      ))}
      <p className="gr-note">What you type stays on this phone or computer. Nobody else can see it, including me.</p>
    </div>
  )
}
