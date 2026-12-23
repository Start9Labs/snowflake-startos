# AGENTS.md

This is a StartOS service-package repository — it builds a `.s9pk` for StartOS.

Develop it inside a StartOS packaging workspace created by `start-cli s9pk init-workspace`,
which provides the packaging guide and agent context one level up. If you're reading this in a
bare clone with no workspace, the full guide is at <https://docs.start9.com/packaging>.

## This repo

- **Take the proxy from `thetorproject/snowflake-proxy`'s image** — don't vendor the Go source
  or build it here; the `Dockerfile` only re-bases the binary.
- **`dashboard/index.cgi` parses the proxy's hourly summary by field position** (`$9`
  connections, `$16` down, `$21` up); check that line against upstream's
  `common/event/interface.go` on every version bump.
- **Don't drop `-metrics`** — the loopback 9999 listener is the proxy's only readiness signal.
