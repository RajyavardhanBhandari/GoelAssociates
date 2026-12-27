(() => {
  const entry = document.querySelector("#legal-entry");
  const acceptEntry = document.querySelector("#legal-entry-accept");
  const entryKey = "goel-entry-ack-v1";
  if (entry && acceptEntry) {
    let acknowledged = false;
    try { acknowledged = window.sessionStorage.getItem(entryKey) === "acknowledged"; } catch (_) {}
    if (!acknowledged) {
      entry.hidden = false;
      document.body.classList.add("legal-entry-open");
      const background = Array.from(document.body.children).filter(el => el !== entry && el.tagName !== "SCRIPT");
      background.forEach(el => el.setAttribute("inert", ""));
      acceptEntry.focus();
      acceptEntry.addEventListener("click", () => {
        try { window.sessionStorage.setItem(entryKey, "acknowledged"); } catch (_) {}
        entry.hidden = true;
        document.body.classList.remove("legal-entry-open");
        background.forEach(el => el.removeAttribute("inert"));
        const returnFocus = document.querySelector(".site-header a.brand");
        if (returnFocus) returnFocus.focus();
      });
      entry.addEventListener("keydown", event => {
        if (event.key !== "Tab") return;
        const focusable = Array.from(entry.querySelectorAll('a[href],button:not([disabled])'));
        if (!focusable.length) return;
        const first = focusable[0], last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      });
    }
  }

  const menu = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#primary-nav");

  if (menu && nav) {
    const closeMenu = () => {
      menu.setAttribute("aria-expanded", "false");
      nav.classList.remove("is-open");
    };

    menu.addEventListener("click", () => {
      const isOpen = menu.getAttribute("aria-expanded") === "true";
      menu.setAttribute("aria-expanded", String(!isOpen));
      nav.classList.toggle("is-open", !isOpen);
    });

    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
    document.addEventListener("keydown", event => {
      if (event.key === "Escape") closeMenu();
    });
    document.addEventListener("click", event => {
      if (nav.classList.contains("is-open") && !nav.contains(event.target) && !menu.contains(event.target)) closeMenu();
    });
  }

  const year = document.querySelector("#year");
  if (year) year.textContent = new Date().getFullYear();

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const observer = !prefersReducedMotion && "IntersectionObserver" in window
    ? new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 })
    : null;

  document.querySelectorAll(".reveal").forEach((el, index) => {
    el.style.transitionDelay = Math.min(index * 90, 450) + "ms";
    if (observer) observer.observe(el);
    else el.classList.add("is-visible");
  });

  // Duplicate marquee items for a seamless loop; clones are hidden from assistive technology.
  document.querySelectorAll(".marquee-track").forEach(track => {
    if (track.dataset.cloned === "true") return;
    Array.from(track.children).forEach(item => {
      const clone = item.cloneNode(true);
      clone.setAttribute("aria-hidden", "true");
      clone.querySelectorAll("a, button, input, textarea, select").forEach(control => control.setAttribute("tabindex", "-1"));
      track.appendChild(clone);
    });
    track.dataset.cloned = "true";
  });

  const form = document.querySelector("#contact-form");
  const note = document.querySelector("#form-note");
  if (form) {
    form.addEventListener("submit", event => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const data = new FormData(form);
      const subject = encodeURIComponent("Legal enquiry — Goel Associates");
      const body = encodeURIComponent(
        "Name: " + data.get("name") + "\nEmail: " + data.get("email") +
        "\nMatter: " + data.get("matter") + "\n\nOverview:\n" + data.get("message") +
        "\n\nPlease note: this is an initial enquiry and not confidential communication."
      );
      if (note) note.textContent = "The enquiry form is ready, but the firm’s verified recipient email has not been configured. Please contact the firm directly until this is set up.";
      if (!"contact@goelassociates.example".endsWith(".example")) window.location.href = "mailto:contact@goelassociates.example?subject=" + subject + "&body=" + body;
    });
  }
})();
/* Signature interaction layer: custom cursor, scroll progress, nav morph and subtle image parallax */
(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(pointer: fine)').matches;
  const header = document.querySelector('.site-header');
  const progress = document.createElement('div'); progress.id='ga-scroll-progress'; document.body.appendChild(progress);
  const updateScroll = () => { const max=document.documentElement.scrollHeight-window.innerHeight; progress.style.width=(max>0?window.scrollY/max*100:0)+'%'; if(header)header.classList.toggle('scrolled',window.scrollY>28); };
  window.addEventListener('scroll',updateScroll,{passive:true}); updateScroll();
  if(finePointer && !reduced){
    const dot=document.createElement('div');dot.id='ga-cursor';const ring=document.createElement('div');ring.id='ga-cursor-ring';document.body.append(dot,ring);
    let x=innerWidth/2,y=innerHeight/2,rx=x,ry=y;
    document.addEventListener('mousemove',e=>{x=e.clientX;y=e.clientY;dot.style.left=x+'px';dot.style.top=y+'px';});
    const tick=()=>{rx+=(x-rx)*.16;ry+=(y-ry)*.16;ring.style.left=rx+'px';ring.style.top=ry+'px';requestAnimationFrame(tick);};tick();
    document.querySelectorAll('a,button,[role="button"]').forEach(el=>{el.addEventListener('mouseenter',()=>document.body.classList.add('cursor-hover'));el.addEventListener('mouseleave',()=>document.body.classList.remove('cursor-hover'));});
    const visual=document.querySelector('.hero-visual');if(visual){visual.addEventListener('mousemove',e=>{const r=visual.getBoundingClientRect();const dx=(e.clientX-r.left)/r.width-.5;const dy=(e.clientY-r.top)/r.height-.5;const img=visual.querySelector('img');if(img)img.style.transform='scale(1.06) translate('+dx*10+'px,'+dy*10+'px)';});visual.addEventListener('mouseleave',()=>{const img=visual.querySelector('img');if(img)img.style.transform='';});}
  }
})();

/* Three-dimensional wireframe sculpture + looping brand ticker */
(() => {
 const hero=document.querySelector('.hero-visual');
 if(hero && !hero.querySelector('#ga-geometry')){
  const canvas=document.createElement('canvas');canvas.id='ga-geometry';canvas.setAttribute('aria-hidden','true');hero.appendChild(canvas);
  const ctx=canvas.getContext('2d');let w=0,h=0,angle=0,raf=0;
  const resize=()=>{const r=hero.getBoundingClientRect();const d=Math.min(devicePixelRatio||1,2);w=r.width;h=r.height;canvas.width=w*d;canvas.height=h*d;ctx.setTransform(d,0,0,d,0,0);};
  resize();window.addEventListener('resize',resize,{passive:true});
  const vertices=[];const edges=[];
  // A stellated icosahedron-like wire sculpture: depth and perspective from rotating 3D coordinates.
  const phi=(1+Math.sqrt(5))/2;
  const raw=[[-1,phi,0],[1,phi,0],[-1,-phi,0],[1,-phi,0],[0,-1,phi],[0,1,phi],[0,-1,-phi],[0,1,-phi],[phi,0,-1],[phi,0,1],[-phi,0,-1],[-phi,0,1]];
  raw.forEach(v=>vertices.push(v));
  for(let i=0;i<vertices.length;i++)for(let j=i+1;j<vertices.length;j++){const dist=vertices[i].reduce((s,n,k)=>s+(n-vertices[j][k])**2,0);if(dist<4.1)edges.push([i,j]);}
  const draw=()=>{
   ctx.clearRect(0,0,w,h);angle+=.0045;
   const cx=w*.55,cy=h*.49,scale=Math.min(w,h)*.27;
   const projected=vertices.map(([x,y,z])=>{
    const ax=angle*.72,ay=angle,az=angle*.32;
    let yy=y*Math.cos(ax)-z*Math.sin(ax),zz=y*Math.sin(ax)+z*Math.cos(ax);let xx=x*Math.cos(ay)+zz*Math.sin(ay);zz=-x*Math.sin(ay)+zz*Math.cos(ay);
    let x2=xx*Math.cos(az)-yy*Math.sin(az),y2=xx*Math.sin(az)+yy*Math.cos(az);
    const perspective=3.8/(3.8+zz*.55);
    return [cx+x2*scale*perspective,cy+y2*scale*perspective,zz];
   });
   edges.forEach(([a,b])=>{const p=projected[a],q=projected[b],depth=(p[2]+q[2])/2;ctx.beginPath();ctx.moveTo(p[0],p[1]);ctx.lineTo(q[0],q[1]);ctx.strokeStyle='rgba(207,174,108,'+(.22+(.5+depth/3)*.48)+')';ctx.lineWidth=depth>.2?1.35:.75;ctx.stroke();});
   projected.forEach(p=>{ctx.beginPath();ctx.arc(p[0],p[1],1.6+(p[2]+1)*.5,0,Math.PI*2);ctx.fillStyle='rgba(235,208,151,.75)';ctx.fill();});
   raf=requestAnimationFrame(draw);
  };
  if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches)draw();
  else {angle=.6;draw();cancelAnimationFrame(raf);}
 }
 const strip=document.querySelector('.trust-strip');
 if(strip&&!document.querySelector('.ga-kinetic-marquee')){
  const ticker=document.createElement('div');ticker.className='ga-kinetic-marquee';ticker.setAttribute('aria-label','Firm principles');
  const track=document.createElement('div');track.className='ga-kinetic-track';
  const phrase='<span>COUNSEL WITH CLARITY <b>✳</b> INTEGRITY IN EVERY INSTRUCTION <b>✳</b> PRINCIPLED ADVOCACY <b>✳</b> DEHRADUN · INDIA <b>✳</b> ';
  track.innerHTML=phrase+phrase;
  ticker.appendChild(track);strip.insertAdjacentElement('afterend',ticker);
 }
 document.querySelectorAll('.about,.practice,.people,.contact').forEach(section=>section.classList.add('ga-orbital-section'));
})();
