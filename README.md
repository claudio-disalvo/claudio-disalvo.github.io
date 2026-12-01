# Claudio Di Salvo — Academic Website

Source repository for [claudio-disalvo.github.io](https://claudio-disalvo.github.io), built with Jekyll and [al-folio](https://github.com/alshedivat/al-folio), deployed automatically via GitHub Actions.

## Quick Maintenance Guide

| What to update | File |
| --- | --- |
| Site info, title, URL, features | `_config.yml` |
| Bio, office address, profile photo | `_pages/about.md` + `assets/img/prof_pic.jpg` |
| Social links (email, Scholar, GitHub, LinkedIn, ORCID) | `_data/socials.yml` |
| Publications (BibTeX) | `_bibliography/papers.bib` |
| Venue badges & co-author links | `_data/venues.yml`, `_data/coauthors.yml` |
| Curriculum Vitae (auto-renders PDF via RenderCV Action) | `_data/cv.yml` |
| News & announcements | `_news/*.md` |
| Research projects | `_projects/*.md` |
| GitHub repository cards | `_data/repositories.yml` |

## Automated Workflows (`.github/workflows/`)

- **`deploy.yml`**: automatically builds and publishes the site to the `gh-pages` branch on every push to `main`.
- **`render-cv.yml`**: automatically compiles `_data/cv.yml` into `assets/rendercv/rendercv_output/Claudio_Di_Salvo_CV.pdf` whenever `_data/cv.yml` changes.
- **`update-citations.yml`**: refreshes `_data/citations.yml` from Google Scholar (`M7kQg2UAAAAJ`) three times a week.

## Publishing Updates

```bash
./publish.sh "Add new publication"
```

## Local Preview (Optional, via Docker)

```bash
docker compose pull
docker compose up
```

Then open `http://localhost:8080`.
