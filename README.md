# Omar Belghith — portfolio

Static HTML/CSS/JS, no build step, no trackers. Deployed on Vercel from this repo.

Identity: forward deployed engineer who ships production LLM systems — engagement stages (discover → prototype → validate → go live → scale), eval evidence, decision records, customer impact. Dark mission-control / deployment-ledger design.
Pages: Home (interactive RBAC + eval demo), Work, Playbook, Writing, About/CV.
Preview: `python3 -m http.server 8000`

## Adding a project
Work page project index (`work/index.html`, `#projects`): copy one `<article class="card reveal">` block, set status tag (`● Live` hot / `◐ Building` / `○ Next` soon), title/link, one-line outcome. For a full case study, copy an `<article class="case reveal">` block: problem, role, built, big number, diagram, FDE relevance. Then push; Vercel auto-deploys.
