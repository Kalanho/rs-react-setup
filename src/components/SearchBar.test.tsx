import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SearchBar } from './SearchBar';

describe('SearchBar', () => {
  it('calls onSearch with city and units', async () => {
    const onSearch = vi.fn();
    render(<SearchBar onSearch={onSearch} isLoading={false} />);
    await userEvent.type(screen.getByPlaceholderText(/enter city/iu), 'Minsk');
    await userEvent.selectOptions(screen.getByRole('combobox'), 'imperial');
    await userEvent.click(screen.getByRole('button', { name: /search/iu }));
    expect(onSearch).toHaveBeenCalledWith('Minsk', 'imperial');
  });

  it('disables submit when empty', () => {
    render(<SearchBar onSearch={vi.fn()} isLoading={false} />);
    expect(screen.getByRole('button', { name: /search/iu })).toBeDisabled();
  });
});
