#!/usr/bin/env node
import { spawnSync } from 'node:child_process'

const bump = process.argv[2] ?? 'patch'

run('pnpm', ['version', bump])
run('pnpm', ['publish', '--no-git-checks'])

function run(command, args) {
  const result = spawnSync(command, args, {
    stdio: 'inherit',
  })

  if (result.status !== 0) {
    process.exit(result.status ?? 1)
  }
}
