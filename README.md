# Software-Engineering-Project
This repo is for our software engineering project.

## Publish to GitHub Pages

Expected URL: https://owenclark05.github.io/Software-Engineering-Project/

The frontend is public; the dashboard still requires Supabase login in production. 
Supabase continues to provide authentication and data services independently of Pages. 
Database access should be enforced through Supabase row-level security policies.
 Verify sign-in and email confirmation after deployment; these require the live Supabase configuration.

To check the production build locally:

```sh
npm run build -- --base=/Software-Engineering-Project/
npm run preview
```
