'use client';
import { useEffect, useState } from 'react';

export default function FeedbackList({ employeeId }: { employeeId: number }) {
  const [items, setItems] = useState<any[]>([]);
  useEffect(() => { fetch(`/api/feedback?employeeId=${employeeId}`).then(r => r.json()).then(setItems); }, [employeeId]);
  return (
    <div className="border rounded-lg p-4 bg-white">
      <h2 className="font-medium mb-2">Feedback</h2>
      <div className="space-y-3">
        {items.map(i => (
          <div key={i.id} className="border rounded p-3">
            <div className="text-sm text-gray-500">{new Date(i.createdAt).toLocaleString()} · {i.author.name}</div>
            <div className="mt-1 text-sm">{i.polished || i.content}</div>
          </div>
        ))}
        {items.length === 0 && <div className="text-sm text-gray-500">No feedback yet.</div>}
      </div>
    </div>
  );
}
