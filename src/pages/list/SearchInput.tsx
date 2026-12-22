import { useEffect, useState } from 'react';

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
}

const DEBOUNCE_MS = 400;

export function SearchInput({ value, onChange }: SearchInputProps) {
  const [localValue, setLocalValue] = useState(value);
  const [prevValue, setPrevValue] = useState(value);

  if (value !== prevValue) {
    setPrevValue(value);
    setLocalValue(value);
  }

  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (localValue !== value) {
        onChange(localValue);
      }
    }, DEBOUNCE_MS);

    return () => window.clearTimeout(timer);
  }, [localValue, value, onChange]);

  return (
    <label className="search">
      <span className="search__label">Search</span>
      <input
        type="search"
        className="search__input"
        value={localValue}
        placeholder="Search characters..."
        onChange={(event) => setLocalValue(event.target.value)}
      />
    </label>
  );
}
