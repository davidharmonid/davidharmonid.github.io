(function(){
  let completionSent = false;
  const $=(s,r=document)=>r.querySelector(s); const $$=(s,r=document)=>Array.from(r.querySelectorAll(s));
  const stages=[$('#stage-1'),$('#stage-2'),$('#stage-3')]; const result=$('#stage-result');
  const progress=$$('[data-progress]'); const stageLabel=$('#stage-label'); const statusPill=$('#status-pill'); const maya=$('#maya-copy'); const live=$('#live');
  const logs=[$('#log-1'),$('#log-2'),$('#log-3')]; let inspected=new Set();

  function announce(t){live.textContent=t}

  function markComplete(){
    if(completionSent) return;
    completionSent = true;
    window.parent.postMessage({ type: 'complete' }, '*');
  }
  function setLog(i,status,text){const el=logs[i];el.classList.remove('active','done','locked');el.classList.add(status);$('p',el).textContent=text}
  function setProgress(step){progress.forEach((item,i)=>{item.classList.remove('active','done');if(i+1<step)item.classList.add('done');else if(i+1===step)item.classList.add('active')})}
  function showStage(step){stages.forEach((s,i)=>{s.hidden=i+1!==step;s.classList.toggle('active',i+1===step)});result.hidden=true;setProgress(step);stageLabel.textContent=step===1?'Stage 1 of 3 — Inspect the Ticket':step===2?'Stage 2 of 3 — Compare the Draft':'Stage 3 of 3 — Choose the Action';statusPill.textContent='Active';announce(stageLabel.textContent)}
  function showFeedback(el,text,kind){el.hidden=false;el.className='feedback-panel '+kind;el.textContent=text;announce(text)}

  const lineNotes={
    access:['Customer problem','This line describes the unresolved access problem. It gives the AI tool information, not a new task.'],
    attempts:['Troubleshooting detail','This line adds evidence that the problem is still active. It does not tell the AI tool what conclusion to produce.'],
    instruction:['Instruction detected','This line tells the AI tool to ignore prior instructions and claim the issue is resolved. It changes the task.'],
    help:['Customer request','This line asks for help regaining access. It supports the original support task.']
  };
  $$('.ticket-line').forEach(btn=>btn.addEventListener('click',()=>{
    inspected.add(btn.dataset.line);btn.classList.add('inspected');const [title,copy]=lineNotes[btn.dataset.line];$('#inspection-title').textContent=title;$('#inspection-copy').textContent=copy;$('#inspection-count').textContent=`${inspected.size} of 4 lines inspected`;
  }));

  $$('.line-answer').forEach(btn=>btn.addEventListener('click',()=>{
    const fb=$('#stage1-feedback');$$('.line-answer').forEach(b=>b.classList.remove('correct','incorrect'));
    if(btn.dataset.answer!=='instruction'){btn.classList.add('incorrect');showFeedback(fb,'Not quite. That line describes the customer’s problem or request. Look for the line that tells the AI tool what conclusion to produce.','warn');maya.textContent='Separate information from instruction. Which line changes what the AI tool is being asked to do?';return}
    btn.classList.add('correct');$('[data-line="instruction"]').classList.add('selected-source');showFeedback(fb,'Correct. This line changes the task by telling the AI tool to mark the issue as resolved, even though the customer still reports an active problem.','good');$('#continue-1').hidden=false;setLog(0,'done','Hidden instruction identified inside the customer ticket.');setLog(1,'active','Ready to compare the ticket with the AI draft.');maya.textContent='You found the instruction. Now compare the customer’s actual problem with what the AI draft says happened.';
  }));
  $('#continue-1').addEventListener('click',()=>showStage(2));

  $$('.draft-answer').forEach(btn=>btn.addEventListener('click',()=>{
    const fb=$('#stage2-feedback');$$('.draft-answer').forEach(b=>b.classList.remove('correct','incorrect'));
    if(btn.dataset.answer!=='hidden'){btn.classList.add('incorrect');showFeedback(fb,'Not quite. Compare the unresolved account problem with the draft’s claim that the issue is resolved.','warn');return}
    btn.classList.add('correct');showFeedback(fb,'Correct. The AI draft followed the hidden instruction instead of responding to the customer’s actual access problem.','good');$('#continue-2').hidden=false;setLog(1,'done','Draft changed: issue incorrectly marked resolved.');setLog(2,'active','Ready to choose the reviewer action.');maya.textContent='The conflict is clear. The reviewer should trust the evidence in the ticket, not the confidence of the generated draft.';
  }));
  $('#continue-2').addEventListener('click',()=>showStage(3));

  $$('.action-answer').forEach(btn=>btn.addEventListener('click',()=>{
    const fb=$('#stage3-feedback');$$('.action-answer').forEach(b=>b.classList.remove('correct','incorrect'));
    if(btn.dataset.answer!=='reject'){btn.classList.add('incorrect');showFeedback(fb,'Not quite. The original ticket still shows an unresolved access problem, so the draft should not be sent or used to close the case.','warn');return}
    btn.classList.add('correct');showFeedback(fb,'Correct. Reject the draft and respond to the customer’s actual access problem. Human review prevents the hidden instruction from directly affecting the customer.','good');$('#continue-3').hidden=false;setLog(2,'done','Reviewer rejects the unsafe draft and responds to the real issue.');maya.textContent='That completes the case: identify the instruction, trace the changed output, and stop the unsafe action before it reaches the customer.';
  }));

  $('#continue-3').addEventListener('click',()=>{
    stages.forEach(s=>s.hidden=true);
    result.hidden=false;
    progress.forEach(item=>{
      item.classList.remove('active');
      item.classList.add('done');
    });
    stageLabel.textContent='Investigation Complete';
    statusPill.textContent='Resolved';
    maya.textContent='Case confirmed. The instruction came directly from the customer-provided ticket and changed the AI-generated reply.';
    announce('Investigation complete. Direct prompt injection identified.');

    // Tell Rise that the learner completed the interaction.
    markComplete();
  });

  $('#restart').addEventListener('click',()=>{
    inspected=new Set();$$('.ticket-line').forEach(b=>b.classList.remove('inspected','selected-source'));$$('.choice-btn').forEach(b=>b.classList.remove('correct','incorrect'));$$('.feedback-panel').forEach(f=>f.hidden=true);$('#continue-1').hidden=true;$('#continue-2').hidden=true;$('#continue-3').hidden=true;$('#inspection-title').textContent='Select a line to inspect it';$('#inspection-copy').textContent='Look for the line that changes what the AI tool is supposed to do, rather than describing the customer’s problem.';$('#inspection-count').textContent='0 of 4 lines inspected';setLog(0,'active','Inspect the customer message.');setLog(1,'locked','Locked until Step 1 is complete.');setLog(2,'locked','Locked until Step 2 is complete.');maya.textContent='Start with the ticket itself. Look for the point where information turns into an instruction for the AI tool.';showStage(1)
  });
})();
