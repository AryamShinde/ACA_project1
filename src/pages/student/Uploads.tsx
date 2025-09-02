export default function Uploads() {
  return (
    <div className="card">
      <h3>Uploads</h3>
      <p>Upload deliverables (PDF, DOCX, ZIP) for this week.</p>
      <input type="file" multiple />
      <button>Submit</button>
    </div>
  )
}
