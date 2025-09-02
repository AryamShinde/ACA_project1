export default function WeeklyReport() {
  return (
    <div className="card">
      <h3>Weekly Report</h3>
      <form className="column gap">
        <label>
          Week Ending
          <input type="date" required />
        </label>
        <label>
          Summary
          <textarea rows={6} placeholder="What did you accomplish?" />
        </label>
        <label>
          Hours Worked
          <input type="number" min={0} />
        </label>
        <button type="submit">Save</button>
      </form>
    </div>
  )
}
