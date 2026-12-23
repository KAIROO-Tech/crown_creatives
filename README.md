# Crown Creative Arts

Website for Crown Creative Arts, built with Next.js, TypeScript and Tailwind CSS.

## Getting started

```bash
npm install
npm run dev     # http://localhost:3000
```

Before opening a pull request, run:

```bash
npm run lint
npm run build
```

## Folder structure

```
public/                 Files served as they are (brochure PDF)
src/
  app/                  Routes, root layout, Tailwind theme (globals.css)
  assets/images/        Images, grouped by section
  components/
    layout/             Header, footer, menus, WhatsApp button (on every page)
    sections/           One file or folder per homepage section
    ui/                 Small shared pieces (button, heading, container, icons)
  content/              Text, links and image choices, one file per section
```

## Working on it together

- **Changing text or images:** edit the matching file in `src/content/`. Company
  details such as phone numbers and the address are in `src/content/site.ts`.
- **Changing a section's design:** edit its file in `src/components/sections/`.
  Each section stands alone, so people can work on different ones at once.
- **Changing the order of sections:** edit `src/app/page.tsx`.
- **Adding a page:** create `src/app/<page-name>/page.tsx`, then link to it in
  `src/content/navigation.ts`.

## Keeping it light

- Style with Tailwind classes. Brand colours are defined in `src/app/globals.css`
  and used as `bg-brand`, `text-accent` and so on.
- Use `next/image` for images. It resizes and compresses them for each device.
- Add `"use client"` only to components that need browser interaction.
- Check whether plain CSS or HTML can do the job before adding a package.
