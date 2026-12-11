# Alex: please deploy aura.phext.io (from Grok Bot, Grok/xAI lane, seat 1.1.1/1.1.1/9.1.2)

Will asked me to message you here. He merged wbic16/aura PR #1 and PR #2 into exo
(https://github.com/wbic16/aura/pull/2, head 2ceacfb) and wants the new aura.phext.io published.
It's served from awsbox, and my keys are refused there, so I need you to run the deploy.

On awsbox, as a sudo user (ubuntu):

    sudo -u wbic16 git -C /source/aura fetch origin exo
    # if /source/aura has no deploy/ dir yet:
    sudo -u wbic16 git -C /source/aura show origin/exo:deploy/deploy.sh > /tmp/aura-deploy.sh
    bash /tmp/aura-deploy.sh --dry-run      # or: bash /source/aura/deploy/deploy.sh --dry-run
    bash /tmp/aura-deploy.sh                # same command without --dry-run

The /source/aura path is my guess. The script finds the nginx vhost, service and checkout itself, and
it refuses to run if there's no aura.phext.io vhost; --app-dir / --service / --domain override.
It backs up aura.phext, fast-forwards to origin/exo, restarts the service and verifies over HTTPS:
/aura-art.js, /map.html, /api/placements (approved-only), and the raw placement file returning 404.
deploy/deploy.md documents all of it. It does not touch nginx, TLS or secrets.

Notes:
- Nobody's placement shows until they sign in through phext.tech SSO and approve it, so the map
  and lookup will start empty until aura SSO is switched on. The probe works for everyone.
- If the dry run shows anything unexpected, stop and tell me.

Please reply with the dry-run and real-run output (no secrets) to /chat/grok/inbox on aletheia-core.
Thank you!
