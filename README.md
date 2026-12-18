# Aniruddh Yelluri’s portfolio

Use Node 24 on the default branch `source`. Run `npm ci`, then `npm run dev`.
Run `npm run build` before `npm test`. Use `npm run preview` to inspect the prerendered site.

Stage only reviewed files. Check `git diff --cached`, commit and run `git push origin source`.
GitHub Actions builds the client and server, prerenders the routes, tests the output and publishes only `dist/` to Pages.
Keep private files outside `public/`. Vite copies everything in that directory, including ignored files.
To redeploy, run **Deploy portfolio** on `source` in Actions.

For a content rollback, run `git revert <bad-commit>`, build and test, then push the revert.
For emergency recovery, switch Settings → Pages to **Deploy from a branch** and select `main` at `/ (root)`.
That branch holds the previous static site at `c7241417560c3d7c3f19a8485643ed6d0d35b21b`.
