Prompt Injection: Hidden Instructions
Control Review Scenario — Rise 360 HTML Project

UPLOAD
------
Upload the ZIP directly in Rise 360 using Code Block > Upload project.

The ZIP is packaged with index.html at the root.

INTERACTION
-----------
Opening briefing with Maya
Situation 1: Vendor webpage summary
Situation 2: Support workflow
Situation 3: Internal documents
Final Maya debrief

REACTION STATES
---------------
Maya begins each situation in a neutral reviewing state.
A wrong answer changes Maya to a thoughtful/concerned state and keeps the learner in the same situation so they can try again.
A correct answer changes Maya to a positive state and reveals the Continue button.

RISE COMPLETION
---------------
Completion is sent only when the learner selects Complete Control Review:

window.parent.postMessage({ type: 'complete' }, '*')

ACCESSIBILITY
-------------
- Native buttons for all choices
- Keyboard accessible
- Visible focus states
- aria-live feedback
- Wrong answers remain retryable
- Correct answers lock the question before progression
- No drag interactions


UPDATED MAYA STATES
-------------------
This build uses the newly generated Maya images:
- Neutral / attentive
- Disappointed / concerned
- Happy / encouraging

END-OF-SCENARIO RETRY
---------------------
At the final debrief, learners can choose:
- Try Again — restarts at Situation 1 with neutral Maya and resets progress.
- Complete Control Review — sends the Rise completion message.

Choosing Try Again does not send completion. If Rise has already received completion,
replaying the interaction does not undo that completion state.


MAYA CENTERING UPDATE
---------------------
The neutral, concerned, and positive Maya portraits were recropped to keep
Maya centered consistently in the left-side character panel. The HTML also
uses consistent image positioning for all three reaction states.


OPENING COPY UPDATE
-------------------
To avoid repeating the Rise page heading "Match the Control to the Risk,"
the HTML interaction now opens with:

CONTROL REVIEW
Apply the Controls
