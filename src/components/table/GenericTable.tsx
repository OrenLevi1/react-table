import React from 'react'
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import Paper from '@mui/material/Paper'
import styles from './GenericTable.module.scss'
import Chip from '@mui/material/Chip'

export type Column<T> = {
  key: string
  header: string
  render?: (item: T) => React.ReactNode
}

type Props<T> = {
  columns: Column<T>[]
  data: T[]
}

export function GenericTable<T>({ columns, data }: Props<T>) {
  return (
    <TableContainer component={Paper} elevation={0} className={styles.tableRoot}>
      <Table size="medium">
        <TableHead>
          <TableRow>
            {columns.map((col) => (
              <TableCell key={col.key}>{col.header}</TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {data.map((row: any) => (
            <TableRow key={row.id} hover className={styles.row}>
              {columns.map((col) => {
                const raw = col.render ? col.render(row) : (row as any)[col.key]
                const isEmpty = raw === null || raw === undefined || (typeof raw === 'string' && raw.toString().trim() === '')
                return (
                  <TableCell key={col.key} className={styles.cell}>
                    {isEmpty ? (
                      <Chip label="No data" size="small" variant="outlined" sx={{ color: 'text.disabled', borderColor: 'divider' }} />
                    ) : (
                      raw
                    )}
                  </TableCell>
                )
              })}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  )
}
