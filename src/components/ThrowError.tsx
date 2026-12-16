import { useState } from 'react';

export function ThrowError() {
  const [shouldThrow, setShouldThrow] = useState(false);
  if (shouldThrow) throw new Error('Test error from ErrorBoundary trigger');
  return <button onClick={() => setShouldThrow(true)}>Trigger error</button>;
}
