# David Harmon | Instructional design portfolio

Public-facing portfolio package prepared using the approved work samples. Nothing has been published automatically.

## Preview the website locally

Extract the ZIP into a folder. Open a Terminal window in the extracted folder and start a local HTTP server:

    python3 -m http.server 8000

Open http://localhost:8000/ in a browser. Use the navigation to explore all eight pages, including video players, captions, the CKNE screenshot gallery, and both complete interactive courses (Prompt Injection and JSON Fundamentals). Stop the server with Control+C. A local HTTP server is recommended because caption tracks and the supplied interactive course may not load completely from a file URL.

## Site structure

- `index.html`: Home and featured work
- `portfolio.html`: Project gallery
- `ckne.html`: CKNE certification pathway, approved static screenshots, and anonymous feedback themes
- `prompt-injection.html`: Scenario-based microlearning and link to the unchanged, supplied interactive course
- `json-fundamentals.html`: Mindsmith instructional design case study with approved course artwork and the full interactive web course
- `ai-workflows.html`: Implemented AI-agent workflow case study and original conceptual diagram
- `multimedia.html`: Three instructional video samples with English captions, including the selected demo excerpts
- `about.html`: Professional background, capabilities, approach, LinkedIn contact, and downloadable public résumé
- `assets/`: Shared styling, approved images, MP4s and WebVTT captions
- `courses/prompt-injection/`: Unchanged supplied Rise 360 web export
- `courses/json-fundamentals/`: Mindsmith web export (diagnostic log excluded; one caption anonymized)

## Rights and privacy
- David has confirmed permission to show the portfolio pages and work samples. Keep the case study attribution and instructor/SME credits intact.
- The complete CKNE courses, SCORM packages, labs, source design documents, evaluation, and survey records are not included. Only the selected screenshots and anonymous feedback themes are shown.
- The full Mindsmith JSON course web export is included with permission. The unused diagnostic log is excluded, and one illustrative caption uses a generic name reference. Original course credits are preserved.
- The supplied prompt-injection course identifies its content as CC BY 4.0 except separately credited material. Keep the course credits and any asset-specific license notices intact. The export is preserved byte-for-byte.
- Multimedia samples are included as the exact approved portfolio excerpts, not additional unselected recordings.
- The downloadable public résumé contains the same professional history as the original and replaces the personal phone and email line with a clickable LinkedIn address. The original personal résumé is not included.

## GitHub Pages deployment
When ready to publish, copy all extracted contents (including the eight HTML pages, assets, courses, and .nojekyll file) to the root of the personal repository `davidharmonid.github.io`. Enable GitHub Pages from the repository settings. No build step is required.

Test both interactive courses, videos, captions, the résumé download, and navigation using the final public URL. Do not publish from a Linux Foundation account.
