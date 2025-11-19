Presentation instructions

This folder contains a Markdown slide deck `slides.md` (Reveal-style, `---` separated slides) that documents the Simple Banking System demo.

Preview locally (recommended)

1. Install `reveal-md` globally (one-time) or use `npx`:

```pwsh
# with npx (no global install required)
npx reveal-md presentation\slides.md --open

# or install globally once
npm install -g reveal-md
reveal-md presentation\slides.md --open
```

`reveal-md` will open a local server and render the Markdown as slides. It supports speaker notes, themes, and export to static HTML.

Export to PDF or HTML

```pwsh
# export to static HTML
npx reveal-md presentation\slides.md --static presentation/dist

# convert to PDF (requires Chrome/Chromium)
npx reveal-md presentation\slides.md --print presentation\slides.pdf
```

Convert to PPTX (optional)

You can convert the Markdown to PPTX using Pandoc — results may need styling edits.

```pwsh
# install pandoc (outside npm, see pandoc site)
pandoc -s presentation\slides.md -t pptx -o presentation\slides.pptx
```

Notes and assets

- The deck includes speaker notes inline in the `slides.md` file (under each slide's "Notes:" section).
- If you want screenshots of the running app inserted into slides, add image files to `presentation/assets/` and update `slides.md` with `![](assets/screenshot.png)`.

Want changes?

- I can add screenshots, convert to PPTX, or generate a PDF export for you. Which would you like next?