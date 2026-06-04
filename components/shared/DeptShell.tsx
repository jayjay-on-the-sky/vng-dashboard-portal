// components/shared/DeptShell.tsx
import * as React from 'react'
import Link from 'next/link'

interface Props {
  children: React.ReactNode
}

export default function DeptShell({ children }: Props) {


  return (
    <div className="min-h-full" style={{ background: 'linear-gradient(160deg, #F0F2F7 0%, #E8EBF2 50%, #EEF0F5 100%)' }}>

      <div className="p-6 space-y-6">
        {children}
      </div>
    </div>
  )
}
