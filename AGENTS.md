# Agent instructions for prettier-config

This is the entry point (prompt) for AI agents when modifying the shared Prettier configuration.

For monorepo-wide instructions, see the root [AGENTS.md](../../AGENTS.md).

## Package overview

`@sergei-dyshel/prettier-config` — shared Prettier config used by all packages in the monorepo. Consumed by adding `"prettier": "@sergei-dyshel/prettier-config"` to a package's `package.json`.

## Mise tasks

This package defines the `format-check` and `format-write` tasks in `mise.tasks.toml`, inherited by all downstream packages.

## Changing the config

Any change here affects formatting across the entire monorepo. After modifying `index.mjs`, run the `format-write-all` task from the monorepo root and verify no unexpected reformatting occurs.
