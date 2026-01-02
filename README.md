# tiny-tactics

## Architecture

This project uses TypeScriptToLua to compile TS source code to Lua. This Lua code is then run by the Love2D game engine via its runner CLI `love`.

I had to install type defs for Love2D and some general Lua type extensions. These are in `package.json` and configured globally in `tsconfig.json`.

A Love2D game has an entry point at `main.lua`. Our game entry point is `src/main.ts`. We use `tsconfig.json`'s `outDir` and `rootDir` to have this all processed at the appropriate directory depth.

I opted to check the `love` MacOS installation into this repo in the `lib` directory. I'm not totally sure if that's desirable. I haven't looked at how to distribute a Love2D game yet.

Added `@gamely/tstl-console` to convert `console.log` to Lua's `print()` for debugging.

## Development

- `npm run dev` - this will watch `src` directory and relaunch the game whenever a change is detected.
- `npm run build` - this will compile the TS in `src` to lua in `dist`. It will also copy `assets` into `dist`.
