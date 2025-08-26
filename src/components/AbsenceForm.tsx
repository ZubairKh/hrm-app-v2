'use client';
import { useEffect, useState } from 'react';

export default function AbsenceForm({ employeeId }: { employeeId: number }) {
  const [start, setStart] = useState('');
  const [end, setEnd] = useState('');
  const [kind, setKind] = useState('vacation');
  const [reason, setReason] = useState('');
  const [loading, setLoading] = useState(false);
  const [items, setItems] = useState<any[]>([]);

  useEffect(() => { fetch(`/api/absences?employeeId=${employeeId}`).then(r=>r.json()).then(setItems); }, [employeeId]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    await fetch('/api/absences', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ employeeId, startDate: start, endDate: end, kind, reason })
    });
    setStart(''); setEnd(''); setReason('');
    setLoading(false);
    location.reload();
  }

  return (
    <div className="grid md:grid-cols-2 gap-4 items-start">
      <div className="border rounded-lg p-4 bg-white">
        <h2 className="font-medium mb-2">Request absence</h2>
        <form onSubmit={submit} className="space-y-2 text-sm">
          <input type="datetime-local" className="border rounded p-2 w-full" value={start} onChange={e=>setStart(e.target.value)} />
          <input type="datetime-local" className="border rounded p-2 w-full" value={end} onChange={e=>setEnd(e.target.value)} />
          <select className="border rounded p-2 w-full" value={kind} onChange={e=>setKind(e.target.value)}>
            <option value="vacation">Vacation</option>
            <option value="sick">Sick</option>
            <option value="unpaid">Unpaid</option>
          </select>
          <textarea className="border rounded p-2 w-full" rows={3} placeholder="Reason (optional)" value={reason} onChange={e=>setReason(e.target.value)} />
          <button disabled={loading} className="px-3 py-1 rounded bg-gray-900 text-white">{loading?"Submitting...":"Submit"}</button>
        </form>
      </div>
      <div className="border rounded-lg p-4 bg-white">
        <h2 className="font-medium mb-2">Your requests</h2>
        <div className="space-y-2 text-sm">
          {items.map(i => (
            <div key={i.id} className="border rounded p-2">
              <div className="text-gray-600">{new Date(i.startDate).toLocaleDateString()} → {new Date(i.endDate).toLocaleDateString()} · {i.kind}</div>
              <div className="text-xs text-gray-500">{i.status}</div>
            </div>
          ))}
          {items.length === 0 && <div className="text-sm text-gray-500">No requests yet.</div>}
        </div>
      </div>
    </div>
  );
}
