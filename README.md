# EduThemes Help Center

Searchable, public help for EduThemes researchers and participants. The site builds to static HTML, CSS, and JavaScript and has its own Firebase Hosting project. It runs independently of the researcher and participant repositories and does not require credentials to build.

## Contents

- Researcher and participant guides generated from a shared content source.
- Searchable articles, stable guide IDs, and section anchors used by the apps.
- Static assets and styles based on the EduThemes design system.

## Build and preview

```sh
git clone https://github.com/ebaprk/EduThemes-Help.git
cd EduThemes-Help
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

## Project guide

| File | Purpose |
| --- | --- |
| [src/guides.mjs](src/guides.mjs) | Guide titles, article content, IDs, and headings. |
| [src/site.mjs](src/site.mjs) | Page and article templates. |
| [src/search.js](src/search.js) | Browser search behavior. |
| [build.mjs](build.mjs) | Generates the static site in `dist/`. |
| [firebase.json](firebase.json) | Firebase static hosting configuration. |

## Check an update

Build the site, preview an article from each audience, search for a known guide, and follow its section links. Confirm that existing app-linked guide IDs and heading anchors still resolve. Publishing requires Firebase CLI authentication and access to the project selected by `.firebaserc`; building and local preview do not.
