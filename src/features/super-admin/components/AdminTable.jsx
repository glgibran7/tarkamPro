function AdminTable({ columns, rows, empty = 'Belum ada data.' }) {
  if (!rows.length) return <p className="rounded-lg border border-border bg-surface p-5 text-sm text-muted">{empty}</p>
  return <div className="overflow-x-auto rounded-lg border border-border"><table className="w-full min-w-[680px] text-left text-sm"><thead className="bg-surface text-muted"><tr>{columns.map((column) => <th className="px-4 py-3 font-medium" key={column.label}>{column.label}</th>)}</tr></thead><tbody>{rows.map((row, index) => <tr className="border-t border-border" key={row.id ?? index}>{columns.map((column) => <td className="px-4 py-3" key={column.label}>{column.render ? column.render(row) : row[column.key] ?? '—'}</td>)}</tr>)}</tbody></table></div>
}

export { AdminTable }
