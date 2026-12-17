# US-03: Deploy every PR and release independently

**Type:** New feature (CI/CD)

## Description
As a reviewer, I want every pull request deployed to its own URL, and every release kept online, so I can try changes in the browser (especially on a phone, e.g. the keyboard/viewport behaviour) while production stays untouched.

### Problem
Deployment is manual (`npm run deploy:netlify`, `deploy:gh`). There is no CI, so changes can't be tried before merging, and older releases are not reachable.

### Solution
GitHub Actions workflow `.github/workflows/netlify-deploy.yml` using Netlify branch/alias deploys on the existing site:
- **Pull request** -> `https://pr-<number>--<site>.netlify.app`, updated on every push, URL commented on the PR (one sticky comment).
- **Tag `v*`** -> `https://release-<tag>--<site>.netlify.app`, permanent per release.
- **Push to `master`** -> production (`https://morsely.netlify.app/`).

Fork PRs are skipped (no secrets available).

### Setup required (one-time)
Add repository secrets `NETLIFY_AUTH_TOKEN` (Netlify user access token) and `NETLIFY_SITE_ID` (Site configuration -> Site ID).

## Acceptance criteria
- Opening/updating a PR posts/updates a comment with a working, PR-specific URL.
- Production is only changed by pushes to `master`.
- Tagging `v1.2.3` creates a stable `release-v1-2-3` URL.
