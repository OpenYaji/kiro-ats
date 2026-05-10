// components/features/jobs/JobBoard.test.tsx
import { render, screen } from '@testing-library/react';
import JobBoard from './JobBoard';
import '@testing-library/jest-dom';

describe('JobBoard', () => {
  it('renders columns for application statuses', () => {
    render(<JobBoard applications={[]} />);
    expect(screen.getByText('Ready')).toBeInTheDocument();
    expect(screen.getByText('Applied')).toBeInTheDocument();
  });
});
