#!/bin/sh
set -e
REMOTE="${MEDIA_REMOTE:-r2:blap64-media}"
if ! command -v rclone >/dev/null 2>&1; then
    echo "rclone is not installed (brew install rclone), see the host setup checklist in docs/superpowers/plans/2026-12-01-media-host-videos.md" >&2
    exit 1
fi
if ! rclone listremotes | grep -qx "${REMOTE%%:*}:"; then
    echo "rclone has no remote named ${REMOTE%%:*}; run rclone config (host setup checklist, step 6)" >&2
    exit 1
fi
node scripts/media-manifest.mjs
rclone copy --checksum --exclude manifest.json --progress media/ "$REMOTE"
