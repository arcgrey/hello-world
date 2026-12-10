// App.tsx
// The top-level React component. This is where your UI starts.
// It calls the /api/hello endpoint on the Express backend,
// waits for the response, and displays the message on screen.
// useState holds the message, useEffect runs the fetch once
// when the component first loads.

import { useState, useEffect, type JSX } from 'react';

function App(): JSX.Element {
  const [message, setMessage] = useState<string>('Loading...');

  useEffect(() => {
    fetch('/api/hello')
      .then((res) => res.json())
      .then((data: { message: string }) => {
        setMessage(data.message);
      })
      .catch(() => {
        setMessage('Something went wrong');
      });
  }, []);

  return (
    <div style={{ textAlign: 'center', marginTop: '40vh', fontFamily: 'system-ui' }}>
      <h1>{message}</h1>
    </div>
  );
}

export default App;