# Aedrieu Constantino — Portfolio

## Run it
Needs Node.js 20 or newer.

    npm install
    npm run dev        # http://localhost:3000
    npm run build      # check the production build before deploying

## Fill in your details
| What | Where |
|---|---|
| Email, GitHub, LinkedIn, academic info | `data/profile.ts` |
| Skills | `data/skills.ts` |
| Konektado text, technologies, repo, teammates | `data/projects.ts` |

## Add files (no code changes needed)
| File | Put it in `public/` as |
|---|---|
| Resume | `resume.pdf` |
| Your photo | `profile.jpg`, `.png` or `.webp` |
| Project card image | `projects/konektado/thumbnail.png` |
| App screenshots | `projects/konektado/screenshots/` |
| Figma exports | `projects/konektado/designs/` |
| System diagrams | `projects/konektado/system-diagrams/` |
| Flowcharts | `projects/konektado/flowcharts/` |
| Database diagrams | `projects/konektado/database/` |
| Other documents (PDF, Word, PowerPoint) | `projects/konektado/documents/` |

Restart or redeploy after adding files. Visitors cannot upload anything.
Everything in `public/` is visible to anyone, so remove private data from screenshots and documents.

## Contact form
With only `profile.email` set, the form opens the visitor's email app.
To send from the page, set `NEXT_PUBLIC_FORM_ENDPOINT` to a form service URL.

## Deploy
Push to GitHub and import the repository on a Next.js host such as Vercel.
Set `NEXT_PUBLIC_SITE_URL` to your site's address for correct metadata.
