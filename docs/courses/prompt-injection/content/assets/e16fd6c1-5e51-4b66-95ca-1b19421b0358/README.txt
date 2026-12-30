Prompt Injection: Hidden Instructions
Evidence 1 — The Ticket That Closed Itself

Rise 360 upload
---------------
Upload the ZIP directly through Code Block > Upload project.
index.html is at the root of the ZIP.

Interaction flow
----------------
1. Inspect the ticket and identify the line that changes the AI tool's task.
2. Compare the unresolved customer problem with the AI-generated draft.
3. Choose the safer reviewer action.
4. Review the final evidence chain and workflow impact.

This version matches the width, visual shell, Maya panel, header treatment, and case-board styling of Evidence 2.


Rise completion
---------------
The interaction sends the Rise completion message only when the learner
finishes Step 3 and selects the final completion button:

window.parent.postMessage({ type: 'complete' }, '*')

The message is not sent on page load and is sent only once per interaction load.
Restarting the investigation does not remove completion.
