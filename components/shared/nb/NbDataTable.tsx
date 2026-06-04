// components/shared/nb/NbDataTable.tsx
import React from 'react'
import { cn } from '@/lib/utils'

interface Props {
  headers: string[]
  rows: Record<string, React.ReactNode>[]
  rowKey?: (row: Record<string, React.ReactNode>, index: number) => string
  className?: string
}

export default function NbDataTable({ headers, rows, rowKey, className }: Props) {
  return (
    <div className={cn('editorial-table-container', className)}>
      <table className="editorial-table w-full">
        <thead>
          <tr>
            {headers.map(h => (
              <th key={h} className="editorial-table-th text-left">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={rowKey ? rowKey(row, i) : i}>
              {headers.map(h => (
                <td key={h} className="editorial-table-td">{row[h] ?? '—'}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
