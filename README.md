# Joseph Loomis — Personal Website

Joseph Loomis's personal website, with home, projects, and blog pages. Built with vanilla JavaScript, CSS, and Webpack, with client-side routing.

**Live website:** [joseph-loomis.com](https://joseph-loomis.com)

## Local development

Use Node.js 24 (the version used in CI) and npm.

```sh
cd frontend
npm ci
npm run dev
```

Open [localhost:5001](http://localhost:5001). The development server supports hot reload and client-side routes.

## Production build

From `frontend/`:

```sh
npm run build
node server.js
```

Webpack writes the production files to `frontend/dist/`. The Express server serves that directory at [localhost:3000](http://localhost:3000), with a fallback to `index.html` for client-side routes. Set `PORT` to use a different port.

## Checks

Run these commands from `frontend/`:

```sh
npm run lint
npx playwright install
npm run build
npm run test:e2e
```

Playwright runs tests in Chromium, Firefox, and WebKit. Its configuration starts the Express server on port 3001; build the site before running the tests. Use `npm run test:e2e:ui` for the interactive test runner.

## Project structure

```text
frontend/
  src/
    assets/       Images
    components/   Shared UI components
    views/        Home, projects, and blog views
    router.js     Client-side routing
    index.js      Application entry point
    index.css     Site styles
  tests/          Playwright tests
  index.html      HTML template
  server.js       Express server for the production build
  webpack.config.js
.github/workflows/
  pipeline.yml    Lint, tests, and the production deploy
  deploy.yml      Shared build, backup, and upload steps
  staging.yml     Staging deploy
```

## Deployment

GitHub Actions runs linting and browser tests for pull requests and pushes to `master`. After checks pass on a push to `master`, it builds the site, backs up the current deployment, and uploads `frontend/dist/` to the production VPS using SSH and rsync.

The production site is [joseph-loomis.com](https://joseph-loomis.com), served from `/var/www/personal-website`. Production deploy uses the repository secrets `VPS_SSH_KEY`, `VPS_KNOWN_HOSTS`, `VPS_HOST`, and `VPS_USER`. Deployment notifications use the `discord-webhook` secret. The production job runs only on a push to `master`. A pull request skips it.

### Staging

The staging site is [staging.joseph-loomis.com](https://staging.joseph-loomis.com). nginx serves `/var/www/personal-website-staging` on the same Droplet. The browser asks for a username and password. That pair is the `STAGING_BASIC_AUTH` secret, stored as `user:password`.

A pull request into `master` deploys to staging when it changes one of these paths:

- `.github/workflows/deploy.yml`
- `.github/workflows/staging.yml`
- `scripts/deploy/**`

Any other pull request skips the staging deploy. A pull request from a fork skips it too, because a fork does not receive repository secrets. The deploy runs for a pull request opened in this repository, and for a manual run. After `staging.yml` is on `master`, Actions → Deploy to staging → Run workflow starts a deploy manually. Before that merge, the pull request trigger is how a deploy runs.

Staging uses these secrets:

- `STAGING_SSH_KEY`: private key for the `deploy-staging` user, including the `BEGIN` and `END` lines
- `STAGING_USER`: `deploy-staging`
- `STAGING_BASIC_AUTH`: `user:password`, the same pair the browser asks for
- `VPS_HOST` and `VPS_KNOWN_HOSTS`: the Droplet address and host key already used for production

After a staging run, check all of these:

1. The Deploy to staging job is green.
2. The URL returns HTTP 200. Send the basic-auth pair when the server asks for it:

   ```sh
   curl -sS -D - -o /dev/null -w '%{http_code}\n' -u 'user:password' https://staging.joseph-loomis.com
   ```

3. Opening the URL in a browser and logging in shows the build from the branch that ran.
4. `/home/deploy-staging/website-backups` contains a new `build-*` directory from that run.
5. On a pull request, the production deploy job is skipped.

The workflow copies the live web root to `~/website-backups/build-*` before it uploads. For `deploy-staging` that directory is `/home/deploy-staging/website-backups`. To restore a backup, SSH in as `deploy-staging` and copy the chosen directory back over the web root:

```sh
cp -a ~/website-backups/build-XXXXXXXX/. /var/www/personal-website-staging/
```

Replace `build-XXXXXXXX` with the backup to restore. Load the staging URL and confirm it serves that build.

To rehearse, deploy staging, confirm the new `build-*` directory exists, and confirm the URL returns HTTP 200 and shows that build. Run the restore command and confirm the URL serves the restored build. To rehearse a failed upload, point the upload at a missing path, confirm the job fails, and confirm `~/website-backups` is unchanged.
