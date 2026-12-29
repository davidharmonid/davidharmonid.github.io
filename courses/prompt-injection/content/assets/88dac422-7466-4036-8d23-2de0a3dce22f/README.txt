Prompt Injection: Hidden Instructions
Evidence 2 — Trace the Source

PROJECT FILES
-------------
index.html
styles.css
script.js
assets/
  cyber-header.png
  case-board.png
  maya-portrait-crop.png
  maya-room.png (included as an optional visual asset)

WHY THIS VERSION IS DIFFERENT
-----------------------------
The interaction stays in one stable investigation workspace and tests the evidence-tracing skill in a clear sequence.

Step 1 — Clear the request
The learner can try either answer. A wrong answer gives feedback but does not lock the question. The learner chooses when to continue after the correct answer.

Step 2 — Inspect the source
All four webpage items use the same visual treatment so the correct answer is not given away. The learner can inspect any or all items. Inspection notes explain what each item does, but the learner still makes a separate source decision. Wrong source choices can be retried.

Step 3 — Trace the output
The learner first identifies the suspicious AI output, then selects the source sentence that explains it. This explicitly practices tracing the unexpected behavior backward to its origin.

VISUALS
-------
The project uses the course artwork supplied in the conversation:
- wide cyber header image
- case-board artwork as a subtle investigation-board backdrop
- Maya portrait in the reviewer panel
- Maya room artwork included as an optional asset

ACCESSIBILITY
-------------
- All interactive targets are native buttons.
- The entire interaction can be completed with keyboard controls.
- Focus indicators are visible.
- Color is not the only feedback mechanism.
- Dynamic feedback is announced through an aria-live region.
- No dragging is required.

USAGE
-----
Keep index.html, styles.css, script.js, and the assets folder together.
If your LMS/Rise embed accepts ZIP packages, upload the entire ZIP.
If it expects a web-hosted interaction, host the folder and embed index.html.


RISE 360 UPLOAD PROJECT
-----------------------
Upload the ZIP file itself using Rise 360's Code Block > Upload project.

IMPORTANT:
- index.html is at the ROOT of the ZIP.
- styles.css and script.js are also at the root.
- image files are inside assets/.
- Do not zip the containing folder again, or index.html will become one level too deep.


Rise completion
---------------
When the learner completes Step 3 and selects Record Finding, the interaction sends:

window.parent.postMessage({ type: 'complete' }, '*')

The completion message is sent only once per interaction load. Restarting the investigation does not remove completion.
