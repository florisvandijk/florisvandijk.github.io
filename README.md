# Personal research website: Floris van Dijk

Plain HTML and CSS. No build step, no Jekyll, nothing to install. GitHub Pages serves these files exactly as they are.

## Files

| File | What it is |
|---|---|
| `index.html` | Home / About: bio, disclaimer, photo, contact, links |
| `research.html` | Publications, working papers and work in progress, each with an abstract |
| `policy.html` | Policy work: title, co-authors, publication and a Link button |
| `assets/style.css` | All styling. The colours are at the top (`--accent` is the link colour) |
| `assets/site.js` | Light/dark switch and the abstract buttons |
| `assets/photo.jpg` | Your photo |
| `files/` | Put any PDFs you want to host here |
| `.nojekyll` | Tells GitHub not to run Jekyll. Leave it in place |

## Publish on GitHub Pages (about 10 minutes, all in the browser)

1. Create a free account at github.com. Your username becomes your address, so `florisvandijk` gives `https://florisvandijk.github.io`.
2. Click **New repository** and name it exactly `<your-username>.github.io`. Make it **Public** and click **Create repository**.
3. On the new repository page, click **uploading an existing file**. Drag in the *contents* of this folder: `index.html`, `research.html`, `policy.html`, `README.md`, and the `assets` and `files` folders. If you can't see `.nojekyll` on a Mac, press Cmd+Shift+. in Finder to show hidden files. Click **Commit changes**.
4. Go to **Settings → Pages**. Under "Build and deployment" choose **Deploy from a branch**, branch **main**, folder **/ (root)**, then click **Save**.
5. After a minute or two, the site is live at `https://<your-username>.github.io`.

From then on, edit any file directly on github.com (pencil icon → **Commit changes**). The site updates within a minute.

## Common edits

**Add a paper.** In `research.html`, copy one whole `<article class="paper"> … </article>` block, paste it where you want it, and change the title, co-authors, venue, links and abstract. Delete any link button you don't need.

**Add a policy entry.** In `policy.html`, copy one `<article class="pol"> … </article>` block. Edit the title, co-authors, link and the publication line. To link a co-author's name to their website, write `<a href="https://…">First Last</a>`. Delete the French-title line if the piece is in English.

**Where a paper was presented.** Each paper in `research.html` has a commented-out line like this:
`<!-- <div class="presented"><span>Presented at:</span><ul><li>Venue (2026)</li>…</ul></div> -->`
Delete the `<!--` and `-->` to make it visible, then list one `<li>` per venue, for example `<li>WFA (2026)</li>`. For a talk that hasn't happened yet, write it as `<li>AFA (2027, scheduled)</li>`.

**Abstracts.** These are hidden behind an "Abstract" button by default. To show one open when the page loads, write `<div class="abstract-text" data-open>`.

**Status badge.** Put `<span class="status">R&amp;R</span>` after a title (or "Conditionally accepted", "Forthcoming", and so on).

**Photo.** Replace `assets/photo.jpg` with another image of the same name. A portrait about 480×600 px works best.

**Paper PDFs.** Upload them to `files/` and link them as `files/your-paper.pdf`.

**Last updated date.** Edit it in the footer of each page.

**Link colour.** In `assets/style.css`, change `--accent`. The first value applies to light mode, the second to dark mode.

**Custom domain (optional).** Under **Settings → Pages → Custom domain**, enter your domain (for example `florisvandijk.com`) and follow GitHub's DNS instructions.
