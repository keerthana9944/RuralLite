import { sanitizeInput } from '@/lib/utils/sanitize';

describe('sanitizeInput', () => {
  it('removes unsafe html while preserving text', () => {
    const input = '<script>alert(1)</script><p>Hello <strong>world</strong></p>';

    expect(sanitizeInput(input)).toBe('Hello world');
  });

  it('returns an empty string for empty input', () => {
    expect(sanitizeInput('')).toBe('');
  });
});