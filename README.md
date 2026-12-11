# vitest 5: vmThreads + v8 coverage slowdown repro

300 small React component tests (jsdom, `@testing-library/react`), `pool: 'vmThreads'`, `maxWorkers: 1`.

```sh
pnpm install
pnpm generate          # writes src/ and test/ (300 files each)
pnpm test              # no coverage
pnpm test:coverage     # v8 coverage
```

To compare with vitest 4:

```sh
pnpm add -D vitest@4.1.10 @vitest/coverage-v8@4.1.10
```

Measured on macOS (Apple Silicon, 24GB), Node 26, vitest 5.1.2:

| | Duration | Max RSS |
|---|---|---|
| no coverage | 7.4s | 0.6GB |
| v8 coverage | 68s (worker 84%) | 2.3GB |
