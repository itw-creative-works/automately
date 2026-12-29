<p align="center">
  <a href="https://itwcreativeworks.com">
    <img src="https://cdn.itwcreativeworks.com/assets/itw-creative-works/images/logo/itw-creative-works-brandmark-black-x.svg" width="100px">
  </a>
</p>

<p align="center">
  <img src="https://img.shields.io/github/package-json/v/itw-creative-works/automately.svg">
  <br>
  <img src="https://img.shields.io/librariesio/release/npm/automately.svg">
  <img src="https://img.shields.io/bundlephobia/min/automately.svg">
  <img src="https://img.shields.io/npm/dm/automately.svg">
  <img src="https://img.shields.io/node/v/automately.svg">
  <img src="https://img.shields.io/website/https/itwcreativeworks.com.svg">
  <img src="https://img.shields.io/github/license/itw-creative-works/automately.svg">
  <img src="https://img.shields.io/github/contributors/itw-creative-works/automately.svg">
  <img src="https://img.shields.io/github/last-commit/itw-creative-works/automately.svg">
  <br>
  <br>
  <a href="https://itwcreativeworks.com">Site</a> | <a href="https://www.npmjs.com/package/automately">NPM Module</a> | <a href="https://github.com/itw-creative-works/automately">GitHub Repo</a>
  <br>
  <br>
  <strong>automately</strong> is a free npm module that automates the mouse, keyboard, screen, clipboard and windows from Node.js on Mac, Windows, and Linux.
</p>

## 🦄 Features
* Move, click, drag and scroll the mouse
* Type text and press keys
* Take screenshots and read the color of a pixel
* Read and write the clipboard
* List the open windows

## 📦 Install AutoMately
```shell
npm install automately
```

* It needs Node.js 16 or newer.
* An install brings the native parts for Mac, Windows and Linux.
* Linux also needs `libX11` and `libXtst` on the computer.
* On a Mac, the app that runs your script needs the Accessibility and Screen Recording permissions.
* The examples below use these names:

```js
const {
  keyboard, Key, mouse, Button, screen, clipboard, getWindows, getActiveWindow,
  Point, Region, straightTo, centerOf, imageResource, providerRegistry,
} = require('automately');
```

## ⚡️ Using AutoMately
* After you have followed the install step, you can start using `automately`.
* Its calls answer with a promise, so use `await` inside an `async` function.

### ⌨️ Keyboard Control
#### Configuration
- **autoDelayMs**: Configures the delay between keypresses.<br>
  Example:
  ```js
  keyboard.config.autoDelayMs = 100;
  ```

#### `keyboard.type(...keysOrText);`
Types given keys or strings.

Example:
```js
await keyboard.type(Key.LeftSuper, Key.Space);
await keyboard.type('calculator');
```

#### `keyboard.pressKey(...keys);`
Presses and holds multiple keys.

Example:
```js
await keyboard.pressKey(Key.LeftAlt, Key.F4);
await keyboard.releaseKey(Key.LeftAlt, Key.F4);
```

#### `keyboard.releaseKey(...keys);`
Releases multiple keys.

Example:
```js
await keyboard.pressKey(Key.LeftAlt, Key.F4);
await keyboard.releaseKey(Key.LeftAlt, Key.F4);
```

### 🖱 Mouse Control
#### Configuration
- **autoDelayMs**: Configures the delay between mouse clicks and/or scrolls.<br>
  Example:
  ```js
  mouse.config.autoDelayMs = 100;
  ```
- **mouseSpeed**: Configures mouse movement speed in pixels per second.<br>
  Example:
  ```js
  mouse.config.mouseSpeed = 1000;
  ```

#### `mouse.setPosition(point);`
Moves the mouse cursor to a given position instantly.

Example:
```js
await mouse.setPosition(new Point(500, 500));
```

#### `mouse.getPosition();`
Returns a Promise resolving to the current cursor position.

Example:
```js
const position = await mouse.getPosition();
console.log(position); // Point { x: 500, y: 500 }
```

#### `mouse.move(path, movementFunction);`
Moves the mouse cursor along a given path. Without a `movementFunction` it moves at an even speed.

Example:
```js
await mouse.move(straightTo(new Point(500, 500)));
```

#### `mouse.click(button);`
Clicks a mouse button where the cursor is.

Example:
```js
await mouse.click(Button.LEFT);
```

### 🖥 Screen Control
#### Configuration
- **confidence**: Specifies the required matching percentage for image searching.<br>
  Example:
  ```js
  screen.config.confidence = 0.95;
  ```
- **autoHighlight**: Enables automated highlighting of image search results.<br>
  Example:
  ```js
  screen.config.autoHighlight = true;
  ```
- **highlightDurationMs**: Configures the duration of highlight window display.<br>
  Example:
  ```js
  screen.config.highlightDurationMs = 500;
  ```
- **highlightOpacity**: Configures the opacity of highlight windows.<br>
  Example:
  ```js
  screen.config.highlightOpacity = 0.7;
  ```
- **resourceDirectory**: Configures the folder `imageResource()` reads its images from. The default is the folder your script runs in.<br>
  Example:
  ```js
  screen.config.resourceDirectory = '/path/to/resources';
  ```

#### `screen.capture(fileName, fileType, folder);`
* Takes a screenshot and answers the path of the file it wrote.
* The file is a PNG in the folder your script runs in, unless you name another type or folder.

Example:
```js
const { FileType } = require('automately');

await screen.capture('screenshot');
await screen.capture('screenshot', FileType.JPG, '/path/to/folder');
```

#### `screen.captureRegion(fileName, region, fileType, folder);`
Takes a screenshot of one region, and answers the path of the file it wrote.

Example:
```js
await screen.captureRegion('region_screenshot', new Region(0, 0, 100, 100));
```

#### `screen.highlight(region);`
Displays a colored window over a region for easier visual follow-up.

Example:
```js
await screen.highlight(new Region(100, 100, 200, 200));
```

#### `screen.colorAt(point);`
Returns RGBA color information at a specified pixel location.

Example:
```js
const color = await screen.colorAt(new Point(0, 0));
console.log(color); // RGBA { R: 0, G: 0, B: 0, A: 255 }
```

#### `screen.width();`
Returns the main screen's width in pixels.

Example:
```js
const width = await screen.width();
console.log(width); // e.g. 1920
```

#### `screen.height();`
Returns the main screen's height in pixels.

Example:
```js
const height = await screen.height();
console.log(height); // e.g. 1080
```

### 🔍 Finding an Image on the Screen
* `automately` comes without an image finder. Until you register one, `find`, `findAll` and `waitFor` fail with `No ImageFinder registered`.
* A finder is an object with two functions, `findMatch(request)` and `findMatches(request)`, which answer a `MatchResult` and a list of them.

```js
providerRegistry.registerImageFinder(myImageFinder);
```

#### `screen.find(image);`
Finds a match for a given image on the screen, and answers its region.

Example:
```js
const region = await screen.find(imageResource('image.png'));
await mouse.move(straightTo(centerOf(region)));
```

#### `screen.findAll(image);`
Finds all matches for a given image on the screen.

Example:
```js
const matches = await screen.findAll(imageResource('image.png'));
for (const match of matches) {
  await mouse.move(straightTo(centerOf(match)));
}
```

#### `screen.waitFor(image, timeoutMs, intervalMs);`
Waits for a match for a given image on the screen within a specified timeout.

Example:
```js
const region = await screen.waitFor(imageResource('image.png'), 3000, 500);
```

#### `screen.on(image, callback);`
Registers a callback that runs each time the image is found.

Example:
```js
const image = await imageResource('image.png');

screen.on(image, async (matchResult) => {
  await mouse.move(straightTo(centerOf(matchResult.location)));
});

await screen.find(image); // Triggers the callback
```

### 📋 Clipboard
* `clipboard.copy(text)` writes the clipboard, and `clipboard.paste()` returns what it holds.

```js
await clipboard.copy('Hello');
console.log(await clipboard.paste()); // Hello
```

### 🪟 Windows
#### `getWindows();`
* Returns the open windows. `getActiveWindow()` returns the one in front.

```js
for (const window of await getWindows()) {
  console.log(await window.title, await window.region);
}
```

## 🔨 Build and Test
```shell
npm install
npm test
```

* There is nothing to build: this repo does not hold the source of `dist/`, which ships in the npm package.
* The test loads the package and lists the open windows. It never moves the mouse and never types.
* In a clone without `dist/` the test skips.
* `automately` calls the computer through [`automately-lib-manager`](https://github.com/itw-creative-works/automately-lib-manager), which picks the native part for the system it runs on.

## 🗨️ Final Words
If you are still having difficulty, we would love for you to post
a question to [the AutoMately issues page](https://github.com/itw-creative-works/automately/issues). It is much easier to answer questions that include your code and relevant files! So if you can provide them, we'd be extremely grateful (and more likely to help you find the answer!)

## 📚 Projects Using this Library
* [ITW Creative Works](https://itwcreativeworks.com)
* [Somiibo](https://somiibo.com)
* [Slapform](https://slapform.com)
* [StudyMonkey](https://studymonkey.ai)
* [DashQR](https://dashqr.com)
* [Replyify](https://replyify.app)
* [SoundGrail](https://soundgrail.com)
* [Trusteroo](https://trusteroo.com)

Ask us to have your project listed! :)
