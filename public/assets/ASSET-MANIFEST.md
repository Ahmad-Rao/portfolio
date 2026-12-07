# Asset manifest

Every visual asset in this repository is either original artwork created for this
project or an empty slot waiting for a real file. Nothing is copied from an anime,
a game or a stock library.

## Folders

| Folder | Purpose | Current contents |
| --- | --- | --- |
| `hero/` | Hero background images or video frames | Empty - the hero is procedural (Three.js dunes, sand and sage energy) |
| `characters/` | Original character artwork | Empty |
| `backgrounds/` | Section backgrounds | Empty - sections use CSS gradients |
| `effects/` | Sand, energy and overlay effects | Empty - particles are procedural |
| `textures/` | Sand, sandstone, rock and sky textures | Empty - terrain uses vertex colours |
| `models/` | Optimized `.glb` models | Empty |
| `profile/` | Portrait and personal images | `portrait-placeholder.svg` (original illustration) |
| `projects/` | Project screenshots | Empty - cards render original SVG artwork until real screenshots exist |
| `icons/` | Custom icons | Empty - icons come from Lucide |
| `audio/` | Ambient sound | Empty - sound is not enabled in this version |

## Asset rules

1. Prefer WebP for photographs, transparent WebP or PNG for cut-outs.
2. Compress textures and models before committing (`.glb` with Draco, 1k-2k PBR maps).
3. Use responsive image variants and lazy loading for anything below the fold.
4. Document the source and licence of every new asset in this file.
5. Never commit an asset you do not have the rights to use.
6. Never reference a path in code before the file exists - the UI falls back gracefully.

## How to add your own

- **Portrait:** put `portrait.webp` in `profile/`, then update the `<img src>` in
  `src/components/about/About.tsx`.
- **Project screenshots:** add `project-01.webp` etc. to `projects/`, then set
  `image: '/assets/projects/project-01.webp'` in `src/data/projects.ts`.
- **Hero image:** add it to `hero/` and use it inside `HeroFallback.tsx` if you want a
  painted fallback instead of the CSS desert.
- **Models/textures:** load them in `src/scenes/` with `useTexture` or `useGLTF` from
  `@react-three/drei`.

## Licences

- Original SVG artwork and shaders in this repository: © Mohd Ahmad, all rights reserved.
- Fonts: Cormorant Garamond and Inter via Google Fonts (SIL Open Font License).
- Icons: Lucide (ISC licence).
