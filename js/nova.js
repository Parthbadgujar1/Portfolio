/* UI for the in-browser guide. Text and user input never become HTML.
   No fetch requests, cookies, messaging APIs or persistent conversation history. */
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const guide = createPortfolioGuide(portfolio);
  const dialog=$('nova'), input=$('nova-input'), form=$('nova-form');
  const log=$('nova-log'), ideas=$('nova-ideas'), feed=$('nova-scroll');
  const submit=form.querySelector('[type=submit]'), dock=$('nova-dock');
  const launch=document.querySelector('.nova-summon');
  const panorama=document.querySelector('.panorama'), topbar=document.querySelector('.topbar');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const touch=matchMedia('(pointer:coarse)');
  let scene='orbit', scheduled=false, restore;
  if(touch.matches)input.removeAttribute('autofocus');
  function node(tag,cls,text){
    const element=document.createElement(tag);
    if(cls)element.className=cls;
    if(text)element.textContent=text;
    return element;
  }
  // Speech is strictly opt-in. Only on-device English voices are offered.
  // Never pass the visitor's input to the speech engine.
  let synth;
  try{synth=window.speechSynthesis}catch{}
  const voiceButton=node('button','voice-action','Read aloud');
  voiceButton.type='button';
  voiceButton.hidden=true;
  let voice=null, utterance=null, spokenText='';
  function voices(){
    try{
      const local=synth.getVoices().filter(v=>v.localService&&/^en(-|_|$)/i.test(v.lang));
      voice=local.find(v=>/^en[-_]IN/i.test(v.lang)) || local.find(v=>v.default) || local[0];
    }catch{voice=null}
    voiceButton.hidden=!voice;
  }
  function silent(){
    voiceButton.textContent='Read aloud';
    voiceButton.setAttribute('aria-pressed','false');
    dialog.classList.remove('speaking');
    utterance=null;
  }
  function stopSpeech(){
    if(!utterance)return;
    silent();synth.cancel();
  }
  if(synth && window.SpeechSynthesisUtterance){
    voices();synth.addEventListener?.('voiceschanged',voices);
    window.addEventListener('pagehide',stopSpeech);
    dialog.addEventListener('close',stopSpeech);
    voiceButton.onclick=()=>{
      if(utterance){stopSpeech();return}
      if(!voice||!spokenText)return;
      const u=new SpeechSynthesisUtterance(spokenText);
      u.voice=voice;u.lang=voice.lang;u.rate=.98;
      u.onend=()=>{if(utterance===u)silent()};
      u.onerror=()=>{
        if(utterance!==u)return;
        silent();
        voiceButton.textContent='Voice unavailable';
      };
      utterance=u;voiceButton.textContent='Stop reading';
      voiceButton.setAttribute('aria-pressed','true');
      dialog.classList.add('speaking');
      try{synth.speak(u)}catch{u.onerror()}
    };
  }
  function position(){
    scheduled=false;
    const inside=panorama.getBoundingClientRect().bottom;
    const passed=inside<topbar.offsetHeight+96;
    // Show the header shortcut after the illustrated robot scrolls away.
    dock.hidden=scene==='orbit' && !passed && launch.getBoundingClientRect().bottom>topbar.offsetHeight;
  }
  function placeDock(){
    if(!scheduled){scheduled=true;requestAnimationFrame(position)}
  }
  window.addEventListener('scroll',placeDock,{passive:true});
  window.addEventListener('resize',placeDock);
  window.addEventListener('scene',e=>{scene=e.detail;position()});
  position();
  function show(){
    if(dialog.open){input.focus();return}
    if(document.querySelector('dialog[open]'))return;
    restore=document.activeElement;
    dialog.showModal();
    window.dispatchEvent(new CustomEvent('portfolio-modal',{detail:true}));
    if(touch.matches)feed.focus({preventScroll:true});
    else input.focus({preventScroll:true});
  }
  function close(){
    if(!dialog.open)return;
    dialog.close();
    if(restore?.isConnected && !restore.hidden)restore.focus({preventScroll:true});
    window.dispatchEvent(new CustomEvent('portfolio-modal',{detail:false}));
  }
  function jumpTo(id){
    const destination=$(id);
    if(!destination)return;
    const details=destination.closest('details');
    if(details)details.open=true;
    if(location.hash!=='#'+id)location.hash=id;
    destination.scrollIntoView({block:'start',behavior:reduced.matches?'instant':'smooth'});
    if(!destination.hasAttribute('tabindex')){
      destination.tabIndex=-1;
      destination.addEventListener('blur',()=>destination.removeAttribute('tabindex'),{once:true});
    }
    destination.focus({preventScroll:true});
  }
  function run(command){
    close();
    if(command==='archive'){document.querySelector('[data-archive]').click();return}
    if(['recruiters','students','collaborators'].includes(command)){
      document.querySelector('[data-audience="'+command+'"]').click();
      jumpTo('projects');
    }else if(['light','dark'].includes(command)){
      if(document.documentElement.dataset.theme!==command)document.querySelector('.mode').click();
    }else if(['orbit','landscape','particle'].includes(command)){
      const tab=document.querySelector('[data-scene="'+command+'"]');
      tab.click();
      if(panorama.getBoundingClientRect().bottom<topbar.offsetHeight || innerWidth>710)jumpTo('top');
      else tab.scrollIntoView({block:'nearest'});
    }
  }
  function addAction(item){
    const link=node(item.command?'button':'a','',item.label);
    if(item.command){
      link.type='button';
      link.addEventListener('click',()=>run(item.command));
    }else{
      link.href=item.href;
      if(item.href.startsWith('#')){
        link.addEventListener('click',e=>{
          if(e.ctrlKey||e.metaKey||e.altKey||e.shiftKey||e.button!==0)return;
          close();
          // Project URLs continue to the shared project router in site.js.
          if(item.href.startsWith('#project/'))return;
          e.preventDefault();jumpTo(item.href.slice(1));
        });
      }else if(!item.href.startsWith('mailto:')){
        link.target='_blank';link.rel='noopener';
      }
    }
    const icon=document.createElementNS('http://www.w3.org/2000/svg','svg');
    icon.setAttribute('class','icon');icon.setAttribute('aria-hidden','true');
    const use=document.createElementNS(icon.namespaceURI,'use');
    use.setAttribute('href',link.target?'#i-upRight':'#i-arrow');
    icon.append(use);link.append(icon);
    return link;
  }
  function suggestions(list){
    ideas.replaceChildren();
    for(const text of list){
      const b=node('button','',text);
      b.type='button';b.onclick=()=>ask(text);
      ideas.append(b);
    }
    ideas.hidden=!list.length;
  }
  function ask(raw){
    const q=raw.trim().slice(0,240);
    if(!q)return;
    stopSpeech();
    const result=guide.ask(q);
    document.querySelector('.greeting').hidden=true;
    const turn=node('div','turn');
    const user=node('p','nova-query',q);
    const answer=node('div','nova-answer');
    const heading=node('div','nova-answer-title');
    spokenText=(result.title?result.title+'. ':'')+result.message;
    heading.append(node('strong','',result.title||'Nova'),voiceButton);
    answer.append(heading,node('p','',result.message));
    if(result.actions.length){
      const links=node('div','nova-links');
      links.append(...result.actions.map(addAction));answer.append(links);
    }
    turn.append(user,answer);log.append(turn);
    if(log.children.length>18)log.firstElementChild.remove();
    suggestions(result.ideas);
    input.value='';submit.disabled=true;
    if(!touch.matches)input.focus({preventScroll:true});
    else feed.focus({preventScroll:true});
    // For tall replies keep the start of the answer, including its title, in view.
    feed.scrollTop+=turn.getBoundingClientRect().top-feed.getBoundingClientRect().top-14;
  }
  form.onsubmit=e=>{e.preventDefault();ask(input.value)};
  input.oninput=()=>submit.disabled=!input.value.trim();
  $('nova-reset').onclick=()=>{
    stopSpeech();
    document.querySelector('.greeting').hidden=false;
    guide.reset();log.replaceChildren();input.value='';submit.disabled=true;
    suggestions(guide.homeIdeas);feed.scrollTop=0;
    (touch.matches?feed:input).focus({preventScroll:true});
  };
  $('nova-close').onclick=close;
  dialog.addEventListener('cancel',e=>{e.preventDefault();close()});
  dialog.addEventListener('click',e=>{
    if(e.target!==dialog)return;
    const b=dialog.getBoundingClientRect();
    if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)close();
  });
  document.querySelectorAll('[data-nova]').forEach(button=>button.onclick=show);
  document.addEventListener('keydown',e=>{
    if(e.defaultPrevented||e.repeat||e.isComposing||e.altKey)return;
    if(!dialog.open && document.querySelector('dialog[open]'))return;
    if(e.key.toLowerCase()==='k' && (e.ctrlKey||e.metaKey)){
      e.preventDefault();dialog.open?close():show();
    }else if(e.key==='/'&&!dialog.open&&!e.target.closest('input,textarea,select,[contenteditable]')){
      e.preventDefault();show();
    }
  });
  // History can change while a search is open, for example via the browser's back button.
  window.addEventListener('hashchange',()=>{
    if(dialog.open){
      dialog.close();
      window.dispatchEvent(new CustomEvent('portfolio-modal',{detail:!!document.querySelector('dialog[open]')}));
    }
  });
  suggestions(guide.homeIdeas);
})();
