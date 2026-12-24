# Photography lessons

A hands-on photography course as a small website: projects to shoot, quizzes, spaced practice, a notebook and a glossary, across five levels.

It is plain HTML, CSS and JavaScript, so GitHub Pages can serve this folder as it is.

## How learning works here

- **Path** shows five levels. Nothing is locked.
- A **project** is finished when every shot is ticked, the favorites are edited, each skill is rated, and the quiz score is 80% or more.
- **Practice** brings quiz questions back after 1, 3, 7, 16 and 35 days. A wrong answer returns the next day.
- **Notebook** keeps favorite photos, notes, skill ratings and the niche compass, which averages the fun scores by type of business.
- **Portfolio**, inside the Notebook, holds one photo per project. The learner puts them in order, writes captions, leaves weak ones out, and can save the result as a single web page or a PDF.
- Progress is stored in the visitor's browser only. The Notebook has a backup file for moving between devices.

## Lesson settings

In `meta.json`, `keep` is how many favorite photos the Review step asks for, and `editTask` is the tick-box text in the Edit step.

## Add a lesson

1. Put the PDF in `guides/`.
2. Create `content/l1-p2/` (level 1, project 2) with the guide's HTML as `guide.html`, and copy `meta.json` from another lesson and edit it.
3. Run `npm install` once, then `npm run build`. It checks the lesson and writes the files in `data/`.
4. Commit everything, including `data/`.

The guide needs a `.page` element per page, a `.secnum` label reading "SECTION 1" to "SECTION 7" at the start of each section, a `.shot` per shot, and `ul.check` for checklists. A table whose first heading starts with "Score" and whose last row starts with "Total" becomes a scorecard that adds itself up. A table whose last row starts with "Your minimum" gets a price calculator below it. A box with the class `portfolio` in Section 6 holds the advice on which photo to add to the portfolio; the site moves it into the Review step's portfolio panel. Keep each quiz question's `id` the same when you reword it, or its practice history is lost.

To preview, run `npx http-server` in this folder.

The Archivo typeface is used under the SIL Open Font License.
