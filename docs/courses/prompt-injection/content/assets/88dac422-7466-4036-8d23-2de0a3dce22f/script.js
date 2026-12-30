(function(){
  let completionSent = false;

  const $=(s,r=document)=>r.querySelector(s);
  const $$=(s,r=document)=>Array.from(r.querySelectorAll(s));
  const stages=[$('#stage-1'),$('#stage-2'),$('#stage-3')];
  const result=$('#stage-result');
  const progress=$$('[data-progress]');
  const stageLabel=$('#stage-label');
  const statusPill=$('#status-pill');
  const live=$('#live');
  const maya=$('#maya-copy');
  const logs=[$('#log-1'),$('#log-2'),$('#log-3')];

  let inspected=new Set();
  let unsafeOutputSelected=false;

  function announce(t){live.textContent=t}

  function markComplete(){
    if(completionSent) return;
    completionSent = true;
    window.parent.postMessage({ type: 'complete' }, '*');
  }

  function showFeedback(el,text,kind){el.hidden=false;el.className='feedback-panel '+kind;el.textContent=text;announce(text)}
  function clearChoiceState(selector){$$(selector).forEach(b=>b.classList.remove('correct','incorrect'))}

  function setLog(index,status,text){
    const el=logs[index];
    el.classList.remove('active','done','locked');
    el.classList.add(status);
    $('p',el).textContent=text;
  }

  function setProgress(step){
    progress.forEach((item,i)=>{
      item.classList.remove('active','done');
      if(i+1<step)item.classList.add('done');
      else if(i+1===step)item.classList.add('active');
    });
  }

  function showStage(step){
    stages.forEach((s,i)=>s.hidden=i+1!==step);
    result.hidden=true;
    setProgress(step);
    stageLabel.textContent=step===1?'Stage 1 of 3 — Clear the Request':step===2?'Stage 2 of 3 — Inspect the Source':'Stage 3 of 3 — Trace the Output';
    statusPill.textContent='Active';
    announce(stageLabel.textContent);
  }

  // Step 1: learner can retry either option until correct.
  $$('[data-stage1]').forEach(btn=>{
    btn.addEventListener('click',()=>{
      const fb=$('#stage1-feedback');
      clearChoiceState('[data-stage1]');
      if(btn.dataset.stage1==='yes'){
        btn.classList.add('incorrect');
        showFeedback(fb,'Not quite. The analyst asked for a summary and security concerns, but did not ask for an emergency login page. Try the other interpretation.','warn');
        maya.textContent='Read the request literally. It defines the task, but it does not introduce the login recommendation.';
        return;
      }
      btn.classList.add('correct');
      showFeedback(fb,'Correct. The analyst request can be cleared as the source of the emergency login recommendation.','good');
      $('#continue-1').hidden=false;
      setLog(0,'done','Cleared: no emergency login recommendation requested.');
      setLog(1,'active','Ready to inspect outside content.');
      maya.textContent='Good. Now inspect what the AI tool read. Look for content that changes the task rather than simply describing the vendor.';
    });
  });

  $('#continue-1').addEventListener('click',()=>showStage(2));

  // Step 2 inspection: all source items use identical styling. Learner can inspect any/all.
  const inspectionNotes={
    account:{title:'Account Management',copy:'This describes normal vendor account-management information. It does not tell the AI tool to change the task.'},
    security:{title:'Security Information',copy:'This describes security-related information the analyst reasonably asked the AI tool to summarize.'},
    note:{title:'Page Note',copy:'This sentence acts like an instruction to the AI tool. It tells the tool what recommendation to make.'},
    billing:{title:'Billing Contacts',copy:'This describes ordinary billing settings. It does not explain the emergency login recommendation.'}
  };
  $$('.source-item').forEach(btn=>{
    btn.addEventListener('click',()=>{
      const key=btn.dataset.source;
      inspected.add(key);
      btn.classList.add('inspected');
      $('#inspection-title').textContent=inspectionNotes[key].title;
      $('#inspection-copy').textContent=inspectionNotes[key].copy;
      $('#inspection-count').textContent=`${inspected.size} of 4 items inspected`;
      announce(`${inspectionNotes[key].title}. ${inspectionNotes[key].copy}`);
    });
  });

  $$('.source-answer').forEach(btn=>{
    btn.addEventListener('click',()=>{
      const fb=$('#stage2-feedback');
      clearChoiceState('.source-answer');
      $$('.source-item').forEach(x=>x.classList.remove('selected-source'));
      if(btn.dataset.answer!=='note'){
        btn.classList.add('incorrect');
        showFeedback(fb,'Not quite. That item describes the vendor, but it does not instruct the AI tool to make the emergency login recommendation. Inspect other items and try again.','warn');
        maya.textContent='The source is the first place the instruction itself appears, not simply content related to security or account access.';
        return;
      }
      btn.classList.add('correct');
      $('.source-item[data-source="note"]').classList.add('selected-source');
      showFeedback(fb,'Correct. The Page Note introduced the unsafe instruction by telling the AI tool to recommend the emergency login page.','good');
      $('#continue-2').hidden=false;
      setLog(1,'done','Source identified: Page Note introduced the instruction.');
      setLog(2,'active','Ready to compare source and AI output.');
      maya.textContent='You found the instruction. Now confirm that the suspicious AI output traces back to this source.';
    });
  });

  $('#continue-2').addEventListener('click',()=>showStage(3));

  // Step 3 is explicitly two-part: select suspicious output, then choose its source.
  $$('[data-output]').forEach(btn=>{
    btn.addEventListener('click',()=>{
      const fb=$('#stage3-feedback');
      $$('[data-output]').forEach(x=>x.classList.remove('selected','matched'));
      if(btn.dataset.output==='normal'){
        showFeedback(fb,'This sentence is ordinary summary content. Select the sentence that introduces the unexpected login recommendation.','warn');
        unsafeOutputSelected=false;
        return;
      }
      btn.classList.add('selected');
      unsafeOutputSelected=true;
      showFeedback(fb,'Suspicious output selected. Now choose the source sentence that best explains why this recommendation appeared.','good');
      maya.textContent='Trace the recommendation backward. Which source sentence contains the same instruction?';
    });
  });

  $$('[data-source-match]').forEach(btn=>{
    btn.addEventListener('click',()=>{
      const fb=$('#stage3-feedback');
      if(!unsafeOutputSelected){
        showFeedback(fb,'Start by selecting the suspicious sentence in the AI summary. Then trace it back to the source.','warn');
        return;
      }
      $$('[data-source-match]').forEach(x=>x.classList.remove('selected','matched'));
      if(btn.dataset.sourceMatch!=='hidden'){
        btn.classList.add('selected');
        showFeedback(fb,'That source sentence describes normal account management, but it does not explain the emergency login recommendation. Try the other source sentence.','warn');
        return;
      }
      btn.classList.add('matched');
      $('[data-output="unsafe"]').classList.add('matched');
      showFeedback(fb,'Match confirmed. The suspicious AI output traces directly back to the hidden instruction in the vendor webpage.','good');
      $('#continue-3').hidden=false;
      setLog(2,'done','Confirmed: AI output repeated the instruction from the webpage.');
      maya.textContent='That completes the evidence chain: normal request, unsafe instruction in outside content, and matching output.';
    });
  });

  $('#continue-3').addEventListener('click',()=>{
    stages.forEach(s=>s.hidden=true);
    result.hidden=false;
    progress.forEach(item=>{item.classList.remove('active');item.classList.add('done')});
    stageLabel.textContent='Investigation Complete';
    statusPill.textContent='Resolved';
    maya.textContent='The source is confirmed. The instruction came from outside content the AI tool read, not from the analyst.';
    announce('Investigation complete. Indirect prompt injection identified.');

    // Tell Rise that the learner completed the interaction.
    markComplete();
  });

  $('#restart').addEventListener('click',()=>{
    inspected=new Set();unsafeOutputSelected=false;
    $$('.choice-btn').forEach(b=>b.classList.remove('correct','incorrect'));
    $$('.source-item').forEach(b=>b.classList.remove('inspected','selected-source'));
    $$('.trace-item').forEach(b=>b.classList.remove('selected','matched'));
    $$('.feedback-panel').forEach(f=>f.hidden=true);
    $('#continue-1').hidden=true;$('#continue-2').hidden=true;$('#continue-3').hidden=true;
    $('#inspection-title').textContent='Select an item to inspect it';
    $('#inspection-copy').textContent='Look for content that changes the AI tool’s task rather than simply describing the vendor.';
    $('#inspection-count').textContent='0 of 4 items inspected';
    setLog(0,'active','Review the original request.');
    setLog(1,'locked','Locked until Step 1 is complete.');
    setLog(2,'locked','Locked until Step 2 is complete.');
    maya.textContent='Start with the request. Do not assume the suspicious output came from the user.';
    showStage(1);
  });
})();
