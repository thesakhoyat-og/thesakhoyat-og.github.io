/* ===============================================================
   ░░  SIAM — PORTFOLIO  ░░  script.js
   ░░  EDIT EVERYTHING IN THE CONFIG / PROJECTS / POSTS BELOW  ░░
   You don't need to touch index.html or styles.css to add work.
   =============================================================== */

const CONFIG = {
  // —— who you are ——
  name:        "Md Sakhoyat Hossain Siam",
  location:    "Copenhagen, Denmark",
  study:       "De Montfort Univ.",   // shown in the profile card

  // —— your links ——
  email:       "sakhoyat.siam@gmail.com",
  github:      "https://github.com/thesakhoyat-og",
  linkedin:    "https://linkedin.com/in/the-sakhoyat",

  // —— contact form ——
  // Leave blank ("") and the form will open the visitor's email app (works instantly).
  // To collect messages in your inbox automatically, sign up free at formspree.io,
  // create a form, and paste its ID here (e.g. "mqkrabcd").
  formspreeId: "xaejbran"
};

/* ---------------------------------------------------------------
   PROJECTS  —  add a new project by copying one { } block.
   image: paste a screenshot URL, OR leave "" for an auto styled tile.
   demo:  leave "" to hide the live-demo link.
   --------------------------------------------------------------- */

const PROJECTS = [
  {
    title: "Research Agent",
    description: "An AI research assistant: enter a topic and it searches the web and returns a clear summary. Built while learning Python and working with AI APIs.",
    tags: ["Python", "Groq API", "AI Agents"],
    image: "images/ai-chatbot.jpg",
    github: "https://github.com/thesakhoyat-og/Research_Agent",
    demo: ""
  },
  {
    title: "File Integrity Monitor",
    description: "A Python security tool that watches important files and alerts when they change unexpectedly — a basic building block of detecting suspicious activity.",
    tags: ["Python", "Cybersecurity", "File Handling"],
    image: "images/file-integrity.jpg",
    github: "https://github.com/thesakhoyat-og/file-integrity-monitor",
    demo: ""
  },
  {
    title: "AI Chatbot (Groq)",
    description: "A chatbot built with Python and the Groq API. This was my first project working with large language models and exploring how AI-powered conversations work.",
    tags: ["Python", "Groq API", "LLMs"],
    image: "images/groq.jpg",
    github: "https://github.com/thesakhoyat-og/Groq-Ai-Chat-Bot",
    demo: ""
  },
  {
    title: "Security Log Analyzer",
    description: "A Python tool that reads authentication logs and looks for suspicious login activity. It can identify repeated failed login attempts that may indicate a brute-force attack.",
    tags: ["Python", "File Handling", "Log Analysis"],
    image: "images/Security.jpg",
    github: "https://github.com/thesakhoyat-og/Security-Log-Analyzer",
    demo: ""
  },
  {
    title: "Tong Dokan | টং দোকান",
    description: "An e-commerce website inspired by local Bangladeshi shops. I first worked on it using React before rebuilding it with PHP and MySQL. It was a great opportunity to learn both frontend and backend development.",
    tags: ["React", "PHP", "MySQL"],
    image: "images/tongdokan.jpg",
    github: "https://github.com/thesakhoyat-og/tongdokan",
    demo: ""
  },
  {
    title: "Python Streak Notifier",
    description: "I built this tool to help me stay consistent with my daily coding practice. It uses Python, ntfy.sh and Windows Task Scheduler to send reminders directly to my phone.",
    tags: ["Python", "Automation", "ntfy.sh"],
    image: "images/streak.jpg",
    github: "https://github.com/thesakhoyat-og/Python_Streak",
    demo: ""
  },
  {
    title: "News Headlines App",
    description: "A Python application that collects the latest news headlines using an external API. I built it to practice working with REST APIs, JSON data and HTTP requests.",
    tags: ["Python", "REST API", "JSON"],
    image: "images/news.jpg",
    github: "https://github.com/thesakhoyat-og/news-app-using-API",
    demo: ""
  }
];


/* ---------------------------------------------------------------
   BLOG POSTS  —  add a post by copying one { } block.
   url: paste a link (Medium, dev.to, your notes...) or leave "" for now.
   --------------------------------------------------------------- */

const POSTS = [
  {
    date: "June 2026",
    title: "Why I'm choosing cybersecurity as my career",
    excerpt: "How my curiosity about breaking things eventually led me to cybersecurity.",
    url: "",
    body: [
      "It started with curiosity. Nothing special happened. I just wanted to understand how things actually break. Whenever I learned how something worked, I found myself wondering how someone could trick it, bypass it or find a weakness. I kept asking myself these questions, and eventually I decided to explore cybersecurity more seriously.",
      
      "That's how I ended up on TryHackMe, practising SQL injection and learning about SOC fundamentals. Most of the time, I work through these topics at night after finishing my other responsibilities. Nobody assigned this work to me. I simply wanted to learn more and see how much I could do beyond my university studies.",
      
      "Finding time is probably the hardest part. I'm studying Computer Science full-time and also working part-time jobs to support myself. So I usually study cybersecurity whenever I get some free time, whether that's in the evening, on weekends or before going to sleep. Some weeks I make good progress. Other weeks I barely open TryHackMe. I'm slowly learning that missing a day doesn't mean I've failed.",
      
      "I've also thought about why I want to work in cybersecurity, especially now that AI is becoming such a big part of the tech industry. I believe AI will change the way security professionals work, but it also creates new challenges. Phishing attacks are becoming more sophisticated, and more businesses are relying on systems that need proper security. I find that interesting because I want to understand how these systems work and how to protect them.",
      
      "I'm still a student, and I have a lot to learn. I'm not an expert, and I don't pretend to be one. I'm still building my skills while working jobs that are completely different from the career I want. But I know I'm moving in the right direction, and I'm looking forward to seeing where this journey takes me."
    ]
  },
  {
    date: "June 2026",
    title: "Building Tong Dokan: our experience working as a team",
    excerpt: "Five students, several sprints and plenty of GitHub problems. Here's what I learned from building an e-commerce application with my teammates.",
    url: "",
    body: [
      "Tong Dokan was our Agile Development Team Project at university. Five of us worked together to build an e-commerce website over several weeks. Khalid was our SCRUM Master, while Ovy, Shafin and Mahraz worked on different parts of the application. I took the role of Product Manager.",
      
      "I was mainly responsible for the Product Management System. This part of the application allows users to add, edit, view and delete products. I worked with the frontend forms, PHP backend logic and MySQL database. I also prepared test logs to check whether the forms were working correctly. For example, we tested what happened when someone entered a negative price or left the product name empty.",
      
      "We followed the Scrum approach and worked in sprints. Every Friday, we met with our teacher to demonstrate our progress and receive feedback through a scoring sheet called EGRID. We also used Jira to manage tasks and kept daily journals to record what we had completed in the morning and afternoon.",
      
      "One of the biggest challenges was managing our GitHub repository. The shared repository belonged to one of our teammates, and I only had collaborator access. Later, I needed my own copy of the project to submit it and include it in my portfolio. I decided to create a new repository under my GitHub account and push the project there. It took some time to figure out git remote and git push, but I learned a lot about working with GitHub and managing repositories.",
      
      "Looking back, working with PHP, MySQL and CRUD operations was only one part of the experience. Communication and teamwork were just as important. We had to keep track of everyone's progress, manage tasks and make sure our work came together properly. We also had to solve problems when things didn't go as planned.",
      
      "The project taught me a lot about working in a development team. You can learn the technical skills from tutorials, but working with other people and dealing with real project problems is a different experience.",
      
      "You can find the project on my GitHub profile."
    ]
  },
  {
    date: "December 2025",
    title: "Python Streak Notifier: how I built my coding reminder",
    excerpt: "A look at how my Python script sends daily reminders to help me stay consistent with coding.",
    url: "",
    body: [
      "I built the Python Streak Notifier because I kept planning to code every day but often stopped after a week or two. I wanted something that would remind me to stay consistent, so I decided to build a small Python application for myself.",
      
      "Here's how it works.",
      
      "Step 1: I run the script once to set everything up. It creates a scheduled task using Windows Task Scheduler. After that, Windows handles the daily reminder automatically.",
      
      "Step 2: I install ntfy.sh on my phone and subscribe to my own notification topic. This service allows my Python script to send notifications directly to my phone.",
      
      "Step 3: At the scheduled time, I receive a notification asking whether I've done my coding practice for the day.",
      
      "Step 4: When I respond, the script updates my progress. It uses basic file handling to read and write information in a local file. This file stores my current streak and the last date I confirmed my practice.",
      
      "Step 5: If I miss a day, the streak resets the next time the script checks my progress. I wanted to keep the system simple rather than add unnecessary features.",
      
      "This wasn't a huge project, but I learned quite a bit while building it. I got more practice with Python, file handling, external APIs and Windows Task Scheduler. Most importantly, I built something that I actually use in my daily routine."
    ]
  }
];


/* ===============================================================
   ░░  ENGINE — you can stop reading here  ░░
   =============================================================== */
(function(){
  // —— wire links ——
  const $ = s => document.querySelector(s);
  $("#navGithub").href = $("#footGithub").href = $("#cGithub").href = CONFIG.github;
  $("#navLinkedin").href = $("#footLinkedin").href = $("#cLinkedin").href = CONFIG.linkedin;
  $("#cEmail").href = "mailto:" + CONFIG.email;
  $("#cEmailText").textContent = CONFIG.email;
  $("#cGithubText").textContent = CONFIG.github.replace(/^https?:\/\//,'');
  $("#cLinkedinText").textContent = CONFIG.linkedin.replace(/^https?:\/\//,'');
  $("#specLocation").textContent = CONFIG.location;
  $("#specStudy").textContent = CONFIG.study;
  $("#footMeta").innerHTML = CONFIG.location + " · " + new Date().getFullYear() + "<br>Built and maintained by hand.";

  // —— accent palette for placeholder tiles ——
  const GRADS = [
    ["#1e2a4a","#2d3f6b"],["#3a2a4a","#5b3d6b"],["#2a4a3f","#3d6b58"],
    ["#4a3a2a","#6b543d"],["#2a3f4a","#3d586b"],["#4a2a3a","#6b3d54"]
  ];

  // —— render projects ——
  const pg = $("#projectsGrid");
  pg.innerHTML = PROJECTS.map((p,i)=>{
    const g = GRADS[i % GRADS.length];
    const thumb = p.image
      ? `<img src="${p.image}" alt="${p.title} preview" loading="lazy">`
      : `<div class="ph" style="background:linear-gradient(135deg,${g[0]},${g[1]})"><div class="ph-grid"></div><span>${p.title.charAt(0)}</span></div>`;
    const demo = p.demo ? `<a href="${p.demo}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><path d="M15 3h6v6"/><path d="M10 14 21 3"/></svg> live</a>` : "";
    return `<article class="card reveal">
      <div class="card-thumb"><span class="card-num">${String(i+1).padStart(2,'0')}</span>${thumb}</div>
      <div class="card-body">
        <h3>${p.title}</h3>
        <p>${p.description}</p>
        <div class="tags">${p.tags.map(t=>`<span class="tag">${t}</span>`).join('')}</div>
        <div class="card-links">
          <a href="${p.github}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.7.5.5 5.7.5 12c0 5.1 3.3 9.4 7.9 10.9.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.7 1.3 3.4 1 .1-.7.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17 5 18 5.3 18 5.3c.6 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6 4.6-1.5 7.9-5.8 7.9-10.9C23.5 5.7 18.3.5 12 .5z"/></svg> code</a>
          ${demo}
        </div>
      </div>
    </article>`;
  }).join('');

  // —— render posts ——
  const pl = $("#postsList");
  pl.innerHTML = POSTS.map((p,i)=>{
    const hasBody = !p.url && p.body && p.body.length;
    const tag = p.url ? 'a' : 'div';
    const attrs = p.url ? `href="${p.url}" target="_blank" rel="noopener"` : (hasBody ? `data-idx="${i}" role="button" tabindex="0"` : "");
    const arrow = hasBody ? '<span class="arrow expand-arrow">↓</span>' : '<span class="arrow">↗</span>';
    const bodyHtml = hasBody
      ? `<div class="post-body" id="post-body-${i}">${p.body.map(par=>`<p>${par}</p>`).join('')}</div>`
      : "";
    return `<${tag} class="post${hasBody?' expandable':''}" ${attrs}>
      <span class="date">${p.date}</span>
      <div class="post-main"><h3>${p.title}</h3><p>${p.excerpt}</p>${bodyHtml}</div>
      ${arrow}
    </${tag}>`;
  }).join('');

  // —— expand/collapse posts with inline body content ——
  pl.querySelectorAll(".post.expandable").forEach(el=>{
    const toggle = () => {
      el.classList.toggle("open");
      const arrow = el.querySelector(".expand-arrow");
      if(arrow) arrow.textContent = el.classList.contains("open") ? "↑" : "↓";
    };
    el.addEventListener("click", toggle);
    el.addEventListener("keydown", (e)=>{ if(e.key==="Enter"||e.key===" "){ e.preventDefault(); toggle(); } });
  });

  // —— nav scroll state ——
  const nav = $("#nav");
  const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 24);
  window.addEventListener("scroll", onScroll, {passive:true}); onScroll();

  // —— mobile menu ——
  const burger = $("#hamburger"), links = $("#navLinks");
  burger.addEventListener("click", ()=>{
    const open = links.classList.toggle("open");
    burger.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", open);
  });
  links.querySelectorAll("a.link").forEach(a=>a.addEventListener("click",()=>{
    links.classList.remove("open"); burger.classList.remove("open"); burger.setAttribute("aria-expanded","false");
  }));

  // —— reveal on scroll ——
  const reduce = window.matchMedia("(prefers-reduced-motion:reduce)").matches;
  if(!reduce){
    const io = new IntersectionObserver((es)=>es.forEach(e=>{
      if(e.isIntersecting){e.target.classList.add("in"); io.unobserve(e.target);}
    }), {threshold:.12, rootMargin:"0px 0px -8% 0px"});
    document.querySelectorAll(".reveal").forEach(el=>io.observe(el));
  } else {
    document.querySelectorAll(".reveal").forEach(el=>el.classList.add("in"));
  }

  // —— hero decrypt / type effect (the signature) ——
  const target = "securing systems  ·  writing python  ·  always learning";
  const typedEl = $("#typed");
  if(reduce){ typedEl.textContent = target; }
  else {
    const glyphs = "!<>-_\\/[]{}=+*^?#01";
    let frame = 0, queue = [];
    for(let i=0;i<target.length;i++){
      const start = Math.floor(Math.random()*18);
      const end = start + Math.floor(Math.random()*18) + 8;
      queue.push({to:target[i], start, end, char:""});
    }
    (function run(){
      let out = "", done = 0;
      queue.forEach(q=>{
        if(frame >= q.end){ done++; out += q.to; }
        else if(frame >= q.start){
          if(!q.char || Math.random() < .28) q.char = glyphs[Math.floor(Math.random()*glyphs.length)];
          out += `<span style="color:var(--accent);opacity:.7">${q.char}</span>`;
        } else { out += ""; }
      });
      typedEl.innerHTML = out;
      if(done < queue.length){ frame++; requestAnimationFrame(run); }
      else typedEl.textContent = target;
    })();
  }

  // —— contact form ——
  const form = $("#contactForm"), status = $("#formStatus"), submit = $("#cf-submit");
  const fields = {
    name: {el:$("#cf-name"), err:$("#err-name"), ok:v=>v.trim().length>0},
    email:{el:$("#cf-email"), err:$("#err-email"), ok:v=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())},
    message:{el:$("#cf-message"), err:$("#err-message"), ok:v=>v.trim().length>2}
  };
  const showStatus = (msg, ok) => {
    status.textContent = msg;
    status.className = "form-status show " + (ok?"ok":"bad");
  };
  form.addEventListener("submit", async (e)=>{
    e.preventDefault();
    let valid = true;
    Object.values(fields).forEach(f=>{
      const good = f.ok(f.el.value);
      f.el.classList.toggle("invalid", !good);
      f.err.classList.toggle("show", !good);
      if(!good) valid = false;
    });
    if(!valid){ showStatus("Please fix the highlighted fields.", false); return; }

    const data = {name:fields.name.el.value, email:fields.email.el.value, message:fields.message.el.value};

    // No Formspree set up yet → fall back to the visitor's email app.
    if(!CONFIG.formspreeId){
      const body = encodeURIComponent(`${data.message}\n\n— ${data.name} (${data.email})`);
      window.location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent("Portfolio message from "+data.name)}&body=${body}`;
      showStatus("Opening your email app…", true);
      return;
    }

    // Formspree path → sends straight to your inbox.
    submit.disabled = true; submit.style.opacity = ".6";
    try{
      const res = await fetch(`https://formspree.io/f/${CONFIG.formspreeId}`,{
        method:"POST", headers:{Accept:"application/json"}, body:new FormData(form)
      });
      if(res.ok){ showStatus("Message sent — thanks! I'll be in touch soon.", true); form.reset(); }
      else { showStatus("Something went wrong. Email me directly instead.", false); }
    }catch(_){ showStatus("Network error. Email me directly instead.", false); }
    finally{ submit.disabled = false; submit.style.opacity = "1"; }
  });
})();
