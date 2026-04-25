interface AdminTableProps {
  title: string;
  columns: string[];
  rows: Array<Record<string, string | number>>;
}

export function AdminTable({ title, columns, rows }: AdminTableProps) {
  return (
    <section className="border border-border bg-surface overflow-hidden">
      <header className="border-b border-border bg-surface-alt px-6 py-5">
        <h2 className="text-[12px] font-medium tracking-[0.1em] uppercase text-foreground">{title}</h2>
      </header>
      <div className="overflow-x-auto">
        <table className="min-w-full text-left">
          <thead className="bg-surface-alt/50">
            <tr>
              {columns.map((column) => (
                <th key={column} className="px-6 py-4 text-[10px] font-medium tracking-[0.1em] uppercase text-muted whitespace-nowrap border-b border-border">
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, rowIdx) => (
              <tr key={rowIdx} className="border-b border-border-light last:border-0 hover:bg-surface-alt/30 transition-colors">
                {columns.map((column) => (
                  <td key={column} className="px-6 py-4 text-[12px] text-foreground whitespace-nowrap">
                    {row[column] ?? '-'}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
