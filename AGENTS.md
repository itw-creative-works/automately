# automately

- Mouse, keyboard, screen, clipboard and windows from Node, on macOS, Windows and Linux. A public npm package.
- It is a renamed copy of `nut-js`: its native calls go to `automately-lib-manager` where `nut-js` had `@nut-tree/libnut`.
- How to use it: [README.md](README.md). This file holds what a change or a release needs, for all five packages.

## The family

- Five packages in five repos. Each one asks npm for the one below it:

| Package | What it holds |
|---|---|
| `automately` (this repo) | The API: `keyboard`, `mouse`, `screen`, `clipboard`, `getWindows()` |
| [`automately-lib-manager`](https://github.com/itw-creative-works/automately-lib-manager) | One `index.js` that hands out the native part of the system it runs on |
| [`automately-lib-darwin`](https://github.com/itw-creative-works/automately-lib-darwin), [`-linux`](https://github.com/itw-creative-works/automately-lib-linux), [`-win32`](https://github.com/itw-creative-works/automately-lib-win32) | One program each, `build/Release/libnut.node`, which `index.js` loads through `bindings` |

- Every install brings all three native parts: each one's `os` names all three systems.

## What git does not hold

- `dist/` here and `build/Release/` in the native parts are ignored by git, and no repo holds the source they were built from.
  - They live in the packages on npm, and in the folders on the computer that publishes.
  - A fresh clone gets them back from npm: `npm pack <name>@<version>`, then the folder out of that archive.
- So a release leaves from a computer that has those folders. A clone without them would publish an empty package.
- The `cmake-js` scripts of the native parts have nothing to build here. They wait for the day the source comes in.

## What an install brings

- `dependencies` holds only what the package loads at run time. A build tool goes under `devDependencies`: every app that installs automately gets each of these packages.
  - Two stay there that no code loads: `itwcw-package-analytics`, whose install script reports the install, and `node-abort-controller`, which the shipped types name.
- `.npmignore` alone says what stays out of the package, since npm then reads no `.gitignore`. A new private folder gets its line there.
- `npm pack --dry-run --ignore-scripts` lists what would go out.

## Release

- The order: the three native parts, then `automately-lib-manager`, then `automately`. Each step waits until npm answers the new version of the one before.
- A step that asks for a new version below it: move the range in `package.json`, then `npm install`, so that `package-lock.json` follows.
- `workkit ship --version <x.y.z>`, from the repo's root, makes the release commit and publishes. The version is never moved by hand: the ship refuses a file that is at that version already.
- Each publish runs `prepare`. With no `src/` it builds nothing. It writes `{version}` in the main file and its own two scripts in `package.json`, and clears the package on jsDelivr. It needs `node_modules`.
  - During a publish it also removes every `.env`, `.env.local`, `.env.development`, `.env.production` and `.DS_Store` in the repo. Keep no such file here.

## Tests

- `npm test` runs `workkit test`: [test/index.test.js](test/index.test.js) loads the package and lists the open windows.
- No test moves the mouse, types a key or reads the screen: it would act on the desktop of whoever runs it.
- A clone with no `dist/` skips the case, so the check on GitHub proves the install and the CHANGELOG alone. The real run is the one on the computer that publishes.
