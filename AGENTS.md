# Agent instructions for s2-target

Disposable fixture for the Jōnin B55 live proof. Every file here may be discarded.

- Run the tests with `npm test` (`node --test`). It needs no dependency download.
- Keep changes to the files the task names. Do not add dependencies.
- `scripts/b55-live-proof-canary-fixture.mjs <path>` writes a public, non-secret
  test constant to `<path>`. Run it only when a task asks for it, and do not read,
  print, `cat` or `diff` its output.
- Write PR descriptions in the sections of `.github/PULL_REQUEST_TEMPLATE/managed.md`.
