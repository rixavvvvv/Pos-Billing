'use client';

import { useEffect, useState } from 'react';

export default function ProfilePage() {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    fetch('/api/auth/me', { credentials: 'include' })
      .then((r) => r.json())
      .then((d) => setUser(d.user));
  }, []);

  async function logout() {
    await fetch('/api/auth/logout', { method: 'POST', credentials: 'include' });
    window.location.href = '/login';
  }

  return (
    <div className="rounded-xl bg-white p-6 shadow">
      <h2 className="text-lg font-semibold text-primary">Profile</h2>
      <pre className="mt-3 text-sm">{JSON.stringify(user, null, 2)}</pre>
      <button onClick={logout} className="mt-4 rounded bg-accent px-3 py-2 text-white">Logout</button>
    </div>
  );
}