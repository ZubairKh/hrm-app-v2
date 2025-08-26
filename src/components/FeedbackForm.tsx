'use client';
import { useState } from 'react';

export default function FeedbackForm({ employeeId }: { employeeId: number }) {
  const [content, setContent] = useState('');
  const [polish, setPolish] = useState(true);
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    await fetch('/api/feedback', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ employeeId, content, polish })
    });
    setContent('');
    setLoading(false);
    location.reload();
  }

  return (
    <form onSubmit={submit} className="space-y-2">
      <textarea value={content} onChange={e => setContent(e.target.value)} placeholder="Write your feedback..." className="w-full border rounded p-2 text-sm" rows={4} />
      <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={polish} onChange={e => setPolish(e.target.checked)} /> Polish with AI</label>
      <button disabled={loading} className="px-3 py-1 rounded bg-gray-900 text-white text-sm">{loading ? "Submitting..." : "Submit"}</button>
    </form>
  );
}
