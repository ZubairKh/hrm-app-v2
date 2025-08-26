'use client';
import { useState } from 'react';

export default function ProfileEditor({ employeeId, profile }: { employeeId: number, profile: any }) {
  const [form, setForm] = useState({
    title: profile?.title || "",
    department: profile?.department || "",
    skills: profile?.skills || "",
    bio: profile?.bio || "",
    phone: profile?.phone || "",
    address: profile?.address || "",
    salary: profile?.salary || "",
    dob: profile?.dob ? new Date(profile.dob).toISOString() : ""
  });
  const [saving, setSaving] = useState(false);

  async function save() {
    setSaving(true);
    await fetch(`/api/employees/${employeeId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, salary: form.salary ? Number(form.salary) : undefined })
    });
    setSaving(false);
    location.reload();
  }

  return (
    <div className="border rounded-lg p-4 bg-white">
      <h2 className="font-medium mb-2">Edit profile</h2>
      <div className="grid grid-cols-2 gap-2 text-sm">
        <input className="border rounded p-2" placeholder="Title" value={form.title} onChange={e=>setForm({...form, title:e.target.value})} />
        <input className="border rounded p-2" placeholder="Department" value={form.department} onChange={e=>setForm({...form, department:e.target.value})} />
        <input className="border rounded p-2 col-span-2" placeholder="Skills (comma-separated)" value={form.skills} onChange={e=>setForm({...form, skills:e.target.value})} />
        <textarea className="border rounded p-2 col-span-2" placeholder="Bio" rows={3} value={form.bio} onChange={e=>setForm({...form, bio:e.target.value})} />
        <input className="border rounded p-2" placeholder="Phone" value={form.phone} onChange={e=>setForm({...form, phone:e.target.value})} />
        <input className="border rounded p-2" placeholder="Address" value={form.address} onChange={e=>setForm({...form, address:e.target.value})} />
        <input className="border rounded p-2" placeholder="Salary (EUR)" value={form.salary} onChange={e=>setForm({...form, salary:e.target.value})} />
        <input className="border rounded p-2" placeholder="DOB (ISO)" value={form.dob} onChange={e=>setForm({...form, dob:e.target.value})} />
      </div>
      <div className="mt-3">
        <button onClick={save} disabled={saving} className="px-3 py-1 rounded bg-gray-900 text-white text-sm">{saving ? "Saving..." : "Save"}</button>
      </div>
    </div>
  );
}
