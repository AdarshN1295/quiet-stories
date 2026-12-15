# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.

## QuietStories Admin

Run `npm run dev`, then open `http://localhost:5173/login` or
`http://admin.localhost:5173/`. Sign in with `admin@example.com` and
`quiet-demo`. This is a frontend demo with a browser session. Production
owner-only access requires server-side authentication and authorization.

Story edits are saved in browser storage for the current origin. To update
the public site, use **Export published JSON** in the admin, replace
`src/data/stories.json` with the export, and rebuild. Comments and Say Hello
show sample records from `src/admin/readerActivity.json`.

For subdomain hosting, point `admin.<your-domain>` at the app and configure
the host to serve `index.html` for client-side routes such as `/stories/new`.
The **Public site** link uses the same origin with the `admin.` prefix removed.

In **Songs**, preview, rename, enable, disable, or remove tracks and select local MP3 files. Download any newly added MP3s into `src/music` using their exported filenames. Replace `src/music/playlist.json` with **Export playlist** and rebuild to apply the changes to the public player. Set the manifest to `null` to discover every bundled MP3 automatically.

Stories with the **Hidden** status remain in the exported archive. The public listings and reader skip them on the next build.

To test comment moderation locally, submit a comment on a story and review it
at `/admin/comments` in the same browser and origin. Pending and hidden
comments do not appear on the story. Sharing comments across visitors or the
admin subdomain requires a backend.
