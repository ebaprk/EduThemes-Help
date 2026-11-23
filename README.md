# EduThemes Help Center

Searchable, public help for EduThemes researchers and participants. The site builds to static HTML, CSS, and JavaScript and has its own Firebase Hosting project. It runs independently of the researcher and participant repositories and does not require credentials to build.

## Build and preview

```sh
npm run build
python3 -m http.server 4179 --directory dist
```

Open `http://localhost:4179`. The build requires Node.js 20 or later and installs no dependencies.

## Update the guides

Edit `src/guides.mjs` to update titles, descriptions, headings, and steps. Both apps link directly to the guide IDs and heading anchors, so keep those identifiers stable when editing. The builds generate the topic collections, articles, and search index from this file.

`src/tokens.css`, `src/components.css`, and `public/eduthemes-mark.svg` are snapshots of the shared EduThemes UI and book mark in the [researcher repository](https://github.com/ebaprk/EduThemes). Refresh them when adopting an app design update. Help-specific layout rules live in `src/help.css`.

## Publish

After checking the build, deploy to the separate Firebase project:

```sh
npm run build
firebase deploy --only hosting
```
