import { mkdirSync, rmSync, writeFileSync } from 'node:fs';

const count = Number(process.argv[2] ?? 300);
rmSync('src', { recursive: true, force: true });
rmSync('test', { recursive: true, force: true });
mkdirSync('src', { recursive: true });
mkdirSync('test', { recursive: true });

for (let index = 0; index < count; index++) {
  writeFileSync(
    `src/component${index}.jsx`,
    `import { useState } from 'react';
export function Component${index}({ label }) {
  const [value, setValue] = useState(0);
  return <button onClick={() => setValue(value + 1)}>{label}:{value}</button>;
}
`,
  );
  writeFileSync(
    `test/component${index}.test.jsx`,
    `import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { afterEach, expect, it } from 'vitest';
import { Component${index} } from '../src/component${index}.jsx';

afterEach(cleanup);

it('increments', () => {
  render(<Component${index} label="count" />);
  fireEvent.click(screen.getByRole('button'));
  expect(screen.getByRole('button').textContent).toBe('count:1');
});
`,
  );
}
