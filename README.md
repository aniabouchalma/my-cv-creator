# 🎀 KittyCV

A mobile-first CV editor with a live A4 preview, four professional styles and a kitty-themed workspace. The mascot stays in the editor, so the exported résumé focuses on your experience.

## Make it yours

1. Select **Start fresh** to clear the sample or replace all example details. Add your experience, education, skills, languages and optional sections.
2. In **Design**, choose **Classic** for neutral typography, **Petal** for a berry accent, **Iris** for serif type, or **Sage** for tighter spacing. Customize fonts and colors, or switch the workspace to dark mode.
3. Open **ATS** to review contact fields, dates, repeated skills, short spelling suggestions and contrast. Paste a job description to compare selected terms with your résumé. Include only qualifications you actually have.
4. Check **Live preview**. Use + and − to zoom or tap the percentage to fit the page. On a desktop the preview appears alongside the editor.
5. Choose **Export** and select the file type requested by the employer.

## Printing and sharing

**Save PDF** opens the system print dialog. Select **Save as PDF**, A4, and turn off browser headers and footers. The preview is continuous. The print dialog shows the final page breaks. Long documents can continue onto more pages. Fit mode reduces size only within a limited range.

**DOCX** creates an editable Word document with paragraphs in reading order. Word can wrap lines and paginate differently. Inspect your exported file, especially dates and contact information, before submitting.

## How review works

The reviewer runs local rules and compares up to 24 frequent terms from a job description. It flags possible issues and offers optional changes. It cannot infer eligibility, verify achievements, predict a hiring decision or guarantee a result. The text preview is a reading-order check of the editor content. To verify a particular PDF, select and copy its text into a plain-text editor.

## Languages and privacy

English · Français · العربية · Español · Deutsch

Switching languages preserves edited drafts. The app stores one draft in this browser’s local storage under `cv-editor-v2`. Anyone with access to this browser profile may be able to read it. Export a backup before clearing browser data or changing devices. The pasted job description is temporary. Fonts may load from Google Fonts. CV content and job descriptions are processed in the browser.

## Run locally

Serve the repository root with any static server, for example

```sh
python -m http.server 8080
```

Open [localhost](http://localhost:8080). No package installation or backend is required.

| File | Purpose |
| --- | --- |
| index.html | Form, design controls, review panel, preview and export dialog |
| styles.css | Mobile layout, desktop split view, dark theme and A4 printing |
| app.js | Sample data, translations, draft storage, document rendering and export |
| studio.js | Tabs, styles, zoom, language labels and review rules |
| zip.js | Local archive writer for DOCX XML files |
| kitty.svg, bow.svg | Decorative artwork for the workspace |

## Regression checklist

- Edit the name, refresh and confirm the draft returns.
- Test the five languages at phone and desktop widths, including Arabic right-to-left navigation.
- Try a repeated skill and check that applying the suggestion preserves the remaining skills.
- Export a short and a multi-page PDF. Confirm the last line and dates survive text extraction.
- Open the DOCX in a document reader and verify the section order.

[MIT license](LICENSE)
