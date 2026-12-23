# Portfolio

Static site. No npm, no build step, no framework. Four files.

## Add a project

Open `script.js`. At the top there's a `PROJECTS` array with one entry
(Carrel) and a commented-out template under it. Copy the template,
fill it in, save. The cards render from that array — nothing else to
change.

Newest first. Each entry:

| field    | what goes in it                                   |
|----------|---------------------------------------------------|
| `name`   | project title                                     |
| `role`   | your part, two or three words                     |
| `status` | `"live"`, `"archive"`, or `""`                    |
| `year`   | shown next to the title                           |
| `blurb`  | one or two sentences: what it is, who for         |
| `points` | the engineering. Lead each with `<strong>…</strong>` |
| `tags`   | technologies, shortest useful names               |
| `links`  | `{ label, href, kind }` — `kind: "live"` gets an arrow |

Write `points` about what was hard and what you did, not about how
passionate you are. "Found a cross-account leak by querying production"
beats "detail-oriented".

## Change the stack list

Also `script.js`, the `STACK` array below `PROJECTS`.

## Change contact details

`index.html` — search for `mycarrelapp@gmail.com`. It appears once, in
the contact section. Swap it for a personal address if you'd rather
keep the Carrel inbox for Carrel.

## Deploy

Same as Carrel, but as its own Cloudflare project:

1. Workers & Pages → **Create application** → Drag and drop
2. Name it `portfolio`
3. Drag in all five files — not a folder, the files
4. Deploy

You get `portfolio.<account>.workers.dev` straight away. To put it on
a domain: that project → Custom domains → add e.g.
`abdulrahmaanfawzer.com` or a subdomain of one you own.

**Create application only this once.** Every update after that is
**New deployment** inside this same project.

## Files

| file         | what it is                                  |
|--------------|---------------------------------------------|
| `index.html` | structure and copy                          |
| `styles.css` | the whole design system                     |
| `script.js`  | project data + scroll reveals + interactions |
| `_headers`   | Cloudflare security and cache rules         |
