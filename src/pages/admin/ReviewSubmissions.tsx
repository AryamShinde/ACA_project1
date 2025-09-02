export default function ReviewSubmissions() {
  const rows = [
    { student: 'Alice', week: '2025-08-29', status: 'On time' },
    { student: 'Bob', week: '2025-08-29', status: 'Missing' },
    { student: 'Cara', week: '2025-08-29', status: 'Late' }
  ]
  return (
    <div className="card">
      <h3>Review Submissions</h3>
      <table>
        <thead>
          <tr>
            <th>Student</th>
            <th>Week</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              <td>{r.student}</td>
              <td>{r.week}</td>
              <td>{r.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <button>Export Compliance Package (ZIP)</button>
    </div>
  )
}
