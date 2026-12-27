/* Nova's local project index. Only the public portfolio records are indexed.
   Exact names take precedence. For open searches, rare terms count more than
   common ones. Matched answers quote the relevant record, with a link to it. */
const createPortfolioGuide = data => {
  'use strict';
  const {projects,experience,events,credentials,offers} = data;
  const byId = new Map(projects.map(p => [p.id,p]));
  const slug = s => s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'')
    .replace(/['’]s\b/g,'').replace(/[^a-z0-9]+/g,' ').trim();
  const stop = new Set(('tell me show give can could would should do does how who when where which why what are is a an to the i my you your he she his their they him it for of from by in on at and as any with want know that this has have use using used about more like there some please find see need did parth badgujar projects project built build work works information info explain details new example one examples also related problem made make search open relevant other').split(' '));
  const aliases = {
    honeypot:['honey pot','honeypot'],concrete:['concrete','fly ash','flyash'],careersaathi:['career saathi','career sathi','careersathi'],
    caregesture:['care gesture'],labelsathi:['label sathi','label saathi','labelsaathi'], 'finsight-weekly':['finsight','fin sight'],
    mindcare:['mind care'],reportforge:['report forge'],sunsys:['sun sys','calling desk'],cryptoagile:['crypto agile'],
    mulering:['mule ring'],revenuepulse:['revenue pulse'],jalchakra:['jal chakra'],terashield:['tera shield'],
    medisync:['medi sync'],solar:['solar','solar tracker'],'ml-lab':['language models','neural networks'],
    nirvona:['nirvoedu','nirvona','nirvonaedu'],adv:['dhakane','dhakne','ramesh','lawyer website'],
    orlune:['thejwell','jwell','jewellery','jewelry'],brainsmart:['brain smart','brainsmart'],satya:['satya cabs'],
    portfolio:['personal portfolio','this portfolio','portfolio website','portfolio site']
  };
  const words = s => [...new Set(slug(s).split(' ').filter(x=>x.length>1 && !stop.has(x)))];
  const has = (str,phrase) => (' '+str+' ').includes(' '+phrase+' ');
  const index = projects.map(p=>{
    const names = [p.title, ...(aliases[p.id]||[])];
    if (!['portfolio','adv'].includes(p.id)) names.push(p.id);
    const tags = slug(p.title+' '+p.technologies.join(' '));
    const terms = new Set(words([tags,p.section,p.status,p.summary,p.role,p.caseStudy?.question || ''].join(' ')));
    return {p, names:names.map(slug).sort((a,b)=>b.length-a.length),tags,terms};
  });
  const freq = new Map();
  for(const record of index) for(const term of record.terms)freq.set(term,1+(freq.get(term)||0));
  function rank(query){
    const keys=words(query);
    return index.map(({p,tags,terms})=>{
      let score=0;
      for(const k of keys){
        if(!terms.has(k))continue;
        const weight=Math.log(1+projects.length/(freq.get(k)||1));
        score+=(has(tags,k)?3:1)*weight;
      }
      return {p,score};
    }).filter(x=>x.score>1.5).sort((a,b)=>b.score-a.score).map(x=>x.p);
  }
  function matchName(q){
    return index.map(({p,names})=>({p,term:names.find(n=>has(q,n))}))
      .filter(r=>r.term).sort((a,b)=>b.term.length-a.term.length).map(r=>r.p);
  }
  const go=(label,href,command)=>({label,href,command});
  const action=(label,command)=>go(label,'',command);
  const item=id=>go(byId.get(id).title,'#project/'+id);
  const reply=(message,actions=[],ideas=[],title='')=>({message,actions,ideas,title});
  const archive=action('All '+projects.length+' projects','archive');
  const resume=go('Read résumé','Parth_Badgujar_Resume.pdf');
  const contact=go('Get in touch','#contact');
  const github=go('GitHub','https://github.com/Parthbadgujar1');
  const linked=go('LinkedIn','https://in.linkedin.com/in/parth-badgujar-012b772b8');
  const email=go('Email Parth','mailto:parthbadgujar1@gmail.com');
  const exp=go('Experience','#experience');
  const lab=go('Model lab','#lab');
  const writing=go('Both books','#writing');
  const sites=go('Live websites','#websites');
  const books=['books/Complete_AI_DS_SWE_Book.pdf','books/The_Web_Decoded.pdf'];
  const topics=[
    [/\b(sql|databases?)\b/,'SQL and databases',0,58],
    [/\b(model evaluation|evaluate a model|validation metrics)\b/,'Model evaluation',0,84],
    [/\bcapstones?\b/,'Capstone projects',0,272],
    [/\b(internet|dns)\b/,'Internet foundations',1,13],
    [/\b(https?|requests?)\b/,'HTTP in depth',1,36],
    [/\b(web performance|site speed|page speed)\b/,'Web performance',1,125]
  ];
  const homeIdeas=['Show me your best ML projects','Where can I start learning?','What are you building now?','Can I see your résumé?','Switch themes'];
  const intro=()=>reply('Parth Badgujar is a third-year AI and Data Science student and an AI/ML intern at DevNest. He works on model evaluation, builds web apps and writes guides for students.',[go('About Parth','#about'),exp,resume],homeIdeas.slice(0,2));
  const featured=()=>reply('For machine learning, start with his concrete strength study. He kept each mix in just one split and measured error on 22 unseen records. The honeypot and CareerSaathi studies explore classification in simulations and synthetic data.',[item('concrete'),item('honeypot'),item('careersaathi'),archive],['Which tools do you use?','Show me the model lab']);
  const collaborator=()=>reply('Parth is looking for feedback on food labels, accessible gesture controls and college report templates. The eight work-in-progress entries include early ideas, prototypes and projects in testing.',[action('Collaborator view','collaborators'),go('Work in progress','#building'),go('Propose a project','mailto:parthbadgujar1@gmail.com?subject=Project%20collaboration')],['Tell me about CareGesture','Show me LabelSathi','What is ReportForge?']);
  const student=()=>reply('Try changing week four in the spending exercise. Notice when the mean moves but the median stays put. Then see how the same idea became a benchmark in FinSight Weekly.',[go('Try the exercise','#baseline'),item('finsight-weekly'),action('Student view','students'),writing],['Where do I find SQL?','How does HTTP work?']);
  let current=null;
  function record(p,q){
    current=p;
    const source=p.links.map(link=>go(link.label,link.url));
    const follow=['What tools did you use?','What was your role?'];
    const actions=[go('Open project','#project/'+p.id),...source.slice(0,3)];
    let text=p.summary;
    const cs=p.caseStudy;
    if(cs)follow.push('What were the results?','What are the limitations?');
    if (/\b(tools?|technologies|tech stack|tech|stack|frameworks?|libraries|languages?|built with|skills)\b/.test(q)){
      text='Tools and methods — '+p.technologies.join(', ')+'.';
    }else if(/\b(role|contribution|responsible|your part|individually|team|involvement|contribute)\b/.test(q)){
      text=p.role+'. '+(cs?.work||p.note||p.summary);
    }else if(/\b(links?|repo|repository|github|source code|url|live demo|source)\b/.test(q)){
      text=source.length?'Here are the project details and the available links.':'There’s no public project link listed. You can read the project details here or ask Parth about it.';
      if(!source.length)actions.push(contact);
    }else if(/\b(status|finished|complete|stage)\b/.test(q))text=p.status+'. '+p.summary;
    else if(cs){
      if (/\b(limitations?|drawbacks?|caveats?|weakness|wrong|failed|issues?)\b/.test(q))text=cs.limitation;
      else if(/\b(test|tested|validation|evaluation|evaluated|evaluate|how did you test)\b/.test(q))text=cs.evaluation;
      else if(/\b(results?|metrics?|performance|score|accuracy|outcomes?)\b/.test(q))text=cs.result;
      else if(/\b(approach|method|implementation|how did|built it)\b/.test(q))text=cs.work;
    }
    // Quotes in this view are written by the developer, the rest by the guide.
    return reply(text||p.summary,actions,follow.filter(x=>slug(x)!==q).slice(-3),p.title);
  }
  function ask(input){
    const q=slug(input.slice(0,240)),is=re=>re.test(q);
    const previous=current;
    current=null;
    const names=matchName(q);
    if(is(/^(take me to|show me|open|go to|give me|i want|give|show|visit)? ?(the |my |your )?(recruiter|hiring manager|hr)( view| path| mode)?$/))return reply('The recruiter view highlights project results and how Parth evaluated them.',[action('Recruiter view','recruiters'),resume,exp]);
    if(is(/^(take me to|show me|open|go to|give me|i want|give|show|visit)? ?(the |my |your )?student(s)?( view| path| mode)?$/))return student();
    if(is(/^(hi|hey|hello|yo|namaste|hi nova|hey nova|hello nova|help|menu|nova|what can you do|who are you|what is nova|how does nova work|commands)$/)){
      return reply('I’m Nova. I find answers in Parth’s project records, point you to book chapters and help you navigate this site. Try a project name, a tool like React or a question about his experience.',[archive,writing,contact],homeIdeas);
    }
    if(is(/^(thanks|thank you|thank you nova|cool|thankyou|ok|okay)$/))return reply('You’re welcome. Where to next?',[archive,exp,contact],homeIdeas.slice(0,2));
    if(is(/^(switch to |show |change to |turn on |open )?(dark|light|night|day|orbit|horizon|mountains|particles?|particle view)( mode| theme| scene| view)?$/)){
      const name=is(/\b(dark|light|night|day)\b/)?(is(/\b(light|day)\b/)?'light':'dark'):is(/horizon|mountains/)?'landscape':is(/particle/)?'particle':'orbit';
      return reply('Choose a view to return to the portfolio.',[action(({light:'Light theme',dark:'Dark theme',landscape:'Horizon',particle:'Particles',orbit:'Orbit'})[name],name)]);
    }
    if(is(/^(scenes?|theme|themes|change scene|switch themes?|change theme|show scenes|settings)$/))return reply('Orbit, Horizon and Particles each have a day and night version.',[action('Orbit','orbit'),action('Horizon','landscape'),action('Particles','particle'),action('Day','light'),action('Night','dark')]);
    if(is(/\b(aether|hackindia)\b/))return reply('Aether 2027 is a HackIndia team application. The first evaluation is pending.',[go('Hackathons','#events')]);
    if(is(/\b(speak|spoken languages?|marathi|hindi|english|languages spoken)\b/)&&!is(/\b(program|programming|code|framework|projects?)\b/))return reply('Parth speaks Marathi, Hindi and English.',[go('Education and languages','#lead'),contact]);
    if(is(/\b(current role|current position|current job|current internship|where do you work|interning|currently employed|intern right now|current employer|where does parth work)\b/))return reply('Parth is a remote AI/ML intern at DevNest from 16 December 2026 to 13 January 2027. He also works on CareerSaathi as a software development intern at Skill Nex Gen.',[exp,item('careersaathi'),resume]);
    if(is(/\b(work with (you|parth|him)|team up|work together|collaboration|collaborate)\b/))return collaborator();
    if(is(/\b(goals?|ambitions?|career plans?|aspirations?|interests?|passion|future plans?|aim)\b/))return reply('Parth wants to build and evaluate machine learning systems. He’s interested in remote machine learning and data science roles and in working with people who can help him test new ideas.',[action('Recruiter view','recruiters'),go('Work in progress','#building'),contact]);
    if(is(/\b(hours?|salary|compensation|stipend|joining date|start date|when can you start)\b/) && !names.length)return reply('Please ask Parth directly about his current schedule and the details of the role.',[email,exp]);
    if(is(/\b(dev ?nest|skill ?nex ?gen|corizo)\b/) || (is(/\bvishx\b/)&&is(/\b(internship|job|roles?|experience|websites|intern|worked|period|when)\b/))){
      const j=experience.find(x=>q.replace(/ /g,'').includes(slug(x.organization).split(' technologies')[0].replace(/ /g,'')));
      if(j)return reply(j.role+' · '+j.period+(j.summary?'\n'+j.summary:''),[exp,...j.projects.slice(0,3).map(item)],['Show me the live websites','What are your skills?'],j.organization);
    }
    if(names.length>1)return reply('These projects match your question. Open a record to see the approach and results.',names.slice(0,5).map(p=>item(p.id)),names.slice(0,2).map(p=>p.title));
    if(names.length)return record(names[0],q);
    if(previous && is(/^(and |what |where |can |how |which |tell |give |show |any |why |did |the |link|repo|tools|stack|result|metric|status|your |role|limit|github|source|more|its |technolog|test|evaluat|accuracy|approach)/) &&
       is(/\b(it|that one|this one|its|this project|this model|tools?|stack|technologies|results?|evaluation|tests?|metrics?|score|limitations?|repo|repository|role|contribution|accuracy|source code|links?|status|more|built with|performance|approach|github)\b/) &&
       !is(/\b(other|projects|profile|linkedin|contact|new|internships?|books?|email|college|resume|roles|websites|skills|job|topics)\b/))return record(previous,q);
    if(is(/\b(resume|cv|curriculum vitae)\b/))return reply('Parth’s one-page résumé covers his degree, internships, technical skills and selected projects.',[resume,exp,contact],['Show me the best ML projects']);
    if(is(/\b(contact|email|e mail|phone|reach|connect|get in touch|write to|send him|socials?|linkedin)\b/))return reply('You can reach Parth at parthbadgujar1@gmail.com or through LinkedIn. The email button opens your mail app.',[email,linked,github]);
    if(is(/\b(github|repositories|repos|source code|git hub)\b/))return reply('These public repositories include the honeypot lab and student career platform.',[github,...['honeypot','careersaathi'].map(id=>go(byId.get(id).title,byId.get(id).links[0].url))]);
    if(is(/\b(about parth|about you|about yourself|who is parth|introduce|bio|background|who is he|what do you do|what does parth do|who built)\b/)||q==='parth'||q==='about')return intro();
    if(is(/\b(gradua\w*|cgpa|college|degree|b tech|btech|study|studying|university|education|schooling|languages spoken|spoken|language do you speak)\b/))return reply('Parth studies Artificial Intelligence and Data Science at CSMSS Chh. Shahu College of Engineering, Chhatrapati Sambhajinagar. He expects to graduate in 2028. His CGPA through semester four is 7.77/10. He speaks Marathi, Hindi and English.',[go('Education and leadership','#lead'),resume]);
    const offer=offers.find(([company])=>has(q,slug(company).split(' ')[0]));
    if(offer && !is(/\b(certificat\w*|course|assessment)\b/))return reply(offer[1]+' · '+offer[2]+'. This is listed under internship offers and selections.',[go('Offers and selections','#selections'),exp],[],offer[0]);
    if(is(/\b(offers?|offer letters?|selections?)\b/))return reply('Parth lists '+offers.length+' additional internship offers and selections separately from his work experience. Open the list to see the companies and roles.',[go('Offers and selections','#selections'),exp]);
    if(is(/\b(leadership|leader|lead|led|iste|sih)\b/))return reply(data.leadership.join(' '),[go('Education and leadership','#lead'),go('Hackathons','#events')]);
    if(is(/\b(hackathons?|competition|exhibitions?|buildathon|vicodathon|awards?)\b/)){
      const e=events.find(e=>has(q,slug(e.name).replace(/ 20\d\d$/,'')));
      return e?reply(e.work+' · '+e.type,[go('Events','#events')],[],e.name):reply('Parth led a team of five for Smart India Hackathon and entered CareerSaathi solo in the SVC Tech AI Buildathon. The events list separates team roles, participation and applications.',[go('Events','#events'),item('careersaathi')]);
    }
    const cert=credentials.find(c=>has(q,slug(c.issuer))||(c.title!=='Python'&&has(q,slug(c.title)))||(/aptitude|icat/.test(q)&&c.issuer==='ICAT')||(q.includes('unity day')&&c.title.includes('Unity'))||(q.includes('agentic ai')&&c.title.includes('Agentic')));
    if(cert)return reply([cert.issuer,cert.type,cert.result].filter(Boolean).join(' · '),[go('Certificates and assessments','#certs')],[],cert.title);
    if(is(/\b(certificates?|certifications?|credentials?|assessments?|scaler|geeksforgeeks|aptitude)\b/))return reply('The '+credentials.length+' entries cover courses, workshops, internship certificates and assessments. Each entry includes its issuer and type.',[go('Certificates and assessments','#certs')]);
    if(is(/\b(availability|available|location|live in|based|remote|hiring|hire|job|looking for|roles?|recruiters?|hr|opportunities|opportunity|work from|where do you live)\b/))return reply('Parth is based in Chhatrapati Sambhajinagar, Maharashtra, India. He’s looking for remote machine learning and data science roles. Start with the project results, then check the résumé or email him about timing.',[action('Recruiter view','recruiters'),resume,contact],['Show me the best ML projects','Where have you worked?']);
    if(is(/\b(experience|internships?|intern|employers|companies|jobs|worked|work history|career|working at|work at|work now)\b/))return reply('Parth is an AI/ML intern at DevNest and works on CareerSaathi at Skill Nex Gen. He completed his VishX web development internship in November 2026. His experience also includes a concrete strength research project and a marketing internship at Corizo.',[exp,resume],['Tell me about DevNest','What did you do at VishX?']);
    if(is(/\b(collaborat\w*|team up|join|prototype[s]?|building|currently making|ongoing|progress|working on|upcoming|current projects|new projects|build together|contribute)\b/))return collaborator();
    if(is(/\b(skills?|tools?|toolkit|stack|technologies|programming languages|frameworks|expertise)\b/))return reply('Parth uses Python, Pandas, NumPy and scikit-learn for modelling, and React, JavaScript and Node.js for web apps. The toolkit links each group of skills to a project.',[go('Toolkit','#skills'),item('concrete'),item('careersaathi')],['Show Python projects','Show React projects']);
    const topic=topics.find(([re])=>is(re));
    if(topic && (is(/\b(capstones?|chapters?|page|book)\b/) || !is(/\b(projects?|apps|websites)\b/))){
      const [,title,n,page]=topic;
      return reply('Open “'+title+'” on page '+page+' of '+(n?'From Idea to Live':'AI, Data Science and Software Engineering')+'. If your PDF viewer starts on the cover, go to page '+page+'.',[go(title+' · p. '+page,books[n]+'#page='+page),writing]);
    }
    if(is(/\b(books?|manuscripts?|chapters?|writing|written|wrote|pdfs?|guides?|read|author|web decoded|from idea to live|ai ds|aids)\b/))return reply('The AI and data science manuscript has 335 pages of theory and exercises. From Idea to Live follows a web request from DNS to deployment over 214 pages. Both complete PDFs are included.',[go('AI & data science',books[0]),go('From Idea to Live',books[1]),writing],['Find SQL','Find HTTP','Find model evaluation']);
    if(is(/\b(learn|learners?|students?|classmates?|beginners?|tutorials?|study plan|start|lesson|teach)\b/))return student();
    if(is(/\b(labs?|experiment|compare|interactive|demo|median|average|mean|exercise)\b/))return reply('Compare two runs of the honeypot or MuleRing using recorded test results. You can also try the spending exercise with your own example value.',[lab,go('Spending exercise','#baseline')]);
    if(is(/\b(websites?|web sites?|web development|web apps?|frontend|client sites?|live sites?|sites|live links|live projects|deployed)\b/))return reply('The eight website links cover work at VishX, independent projects and demos. For a closer look, see the journal metadata work on UORA or the payment and exam flows at Nirvona.',[sites,item('uora'),item('nirvona')],['Tell me about Satya Cabs','Show ORLUNE']);
    if(is(/\b(archive|all projects|every project|all the projects|how many projects|full list|project list|project archive)\b/) || q==='portfolio')return reply('Search '+projects.length+' projects, including '+projects.filter(p=>p.caseStudy).length+' detailed case studies. You can filter by area or search for a tool or topic.',[archive,sites,go('Work in progress','#building')]);
    if(is(/\b(machine learning|ml|ai|data science|featured|best|top|strongest|case studies|highlights)\b/)||!words(q).length&&is(/\b(projects?|work)\b/))return featured();
    if(is(/\blearning\b/))return student();
    if(is(/\b(which result|results?|limitations?|metrics?|performance|how good|accuracy|score|role in it|tools for it)\b/))return reply('Which project do you mean? Pick a study below, or tell me its name.',[lab,archive],['Concrete strength results','Honeypot results','CareerSaathi results']);
    const matches=rank(q);
    if(matches.length===1){
      const tags=slug(matches[0].title+' '+matches[0].technologies.join(' '));
      const keywords=words(q);
      if(keywords.some(word=>has(tags,word))||keywords.length<3)return record(matches[0],q);
    }
    if(matches.length>1)return reply('Here are the closest matches from the project archive. Pick one for details, or ask about it by name.',[...matches.slice(0,4).map(p=>item(p.id)),archive]);
    return reply('I couldn’t match that to the portfolio. Try a project name, a tool like Python or one of the questions below.',[archive,contact],homeIdeas.slice(0,3));
  }
  return {ask,homeIdeas,reset(){current=null}};
};
