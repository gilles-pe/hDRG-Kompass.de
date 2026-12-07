# Liquid Glass UI (vendored subset)

Copied verbatim from https://github.com/bilalgursen/liquid-glass (MIT, see LICENSE),
`src/components/liquid-glass/` at commit 6dedc5d (2026-12-06).

Only the files the site uses are kept: Card, Badge, Button Group, Tabs, Toast and
RangeSlider with their building blocks. Do not edit these files. Customise through
props, `className` and `--glass-tint`. To update, copy the same files again from a
newer commit and bump `@ui-sdk/core` and `@ui-sdk/react` together.

Tailwind v4 (utilities only, no preflight) is loaded for these files in
`src/liquid-glass.css`.
