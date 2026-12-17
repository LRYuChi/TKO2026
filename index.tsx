import React from 'react';
import { createRoot } from 'react-dom/client';
import EventSite from './event-site/App.jsx';

window.addEventListener('pageshow', event => {
  if (event.persisted) window.location.reload();
});

function PreviewLogout({ english }: { english: boolean }) {
  return (
    <form method="post" action="/api/gate">
      <input type="hidden" name="action" value="logout" />
      <button id="lock-site" type="submit">
        {english ? 'Exit preview' : '登出預覽'}
      </button>
    </form>
  );
}

const root = document.getElementById('root');
if (!root) throw new Error('Missing app mount');
createRoot(root).render(<EventSite PreviewLogout={PreviewLogout} />);
