Evidence 3 — Rise-safe build

Upload the ZIP directly in Rise 360 using Code Block > Upload project.

This version is intentionally simpler for Rise:
- index.html is at the ZIP root.
- CSS and JavaScript are embedded directly in index.html.
- Only three local image assets are used.
- Image assets were reduced in size.
- No external libraries or network calls.
- No automatic timed stage changes.
- Learners use explicit Continue buttons.

If Rise still rejects this project, note whether:
1) the ZIP will not upload,
2) the block is blank after upload, or
3) the block loads but buttons do not respond.
That symptom identifies the remaining issue.


Rise completion
---------------
When the learner completes Step 3 and selects Record Finding, the interaction sends:

window.parent.postMessage({ type: 'complete' }, '*')

The message is sent only once per interaction load. Restarting the investigation does not remove completion.
