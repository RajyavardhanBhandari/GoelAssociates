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

/* Engraved legal symbols: per-practice icons and floating courtroom artefacts */
(() => {
 const iconPaths={
  scales:'<path d="M12 3v18M7 6h10M4 6l-2 5h6L6 6M18 6l-2 5h6l-2-5M7 21h10M9 18h6"/><path d="M2 11c0 2 1.3 3 3 3s3-1 3-3M16 11c0 2 1.3 3 3 3s3-1 3-3"/>',
  gavel:'<path d="m4 8 5-5 6 6-5 5zM13 12l7 7M3 21h13M14 3l7 7"/>',
  book:'<path d="M3 5.5A3.5 3.5 0 0 1 6.5 2H21v18H6.5A3.5 3.5 0 0 0 3 23zM3 5.5V23M7 6h10M7 10h8"/>',
  courthouse:'<path d="M2 9 12 3l10 6M4 10h16M5 10v9M9 10v9M15 10v9M19 10v9M3 20h18M2 23h20"/>',
  document:'<path d="M6 2h9l5 5v15H6zM15 2v5h5M9 12h8M9 16h8M9 8h2"/>',
  shield:'<path d="M12 2 20 5v6c0 5-3.5 8.5-8 11-4.5-2.5-8-6-8-11V5zM8 12l3 3 5-6"/>',
  handshake:'<path d="m3 12 4-4 4 2 3-2 7 4-5 6-4-2-3 2zM7 8l3-3 4 1 3-2 4 4M8 14l4 4M11 12l4 4M14 10l4 3"/>',
  scales2:'<path d="M12 2v20M5 5h14M5 5 2 12h6zM19 5l-3 7h6zM8 22h8"/>'
 };
 const practiceIcons=['scales','courthouse','shield','gavel','document','book','handshake','scales2'];
 document.querySelectorAll('.practice-item').forEach((item,i)=>{
  if(item.querySelector('.practice-icon'))return;
  const span=document.createElement('span');span.className='practice-icon';span.setAttribute('aria-hidden','true');
  span.innerHTML='<svg viewBox="0 0 24 24">'+iconPaths[practiceIcons[i%practiceIcons.length]]+'</svg>';
  const index=item.querySelector('.practice-index');if(index)index.insertAdjacentElement('beforebegin',span);
 });
 const visual=document.querySelector('.hero-visual');
 if(visual&&!visual.querySelector('.ga-legal-object')){
  const addObject=(name,cls)=>{const el=document.createElement('div');el.className='ga-legal-object '+cls;el.setAttribute('aria-hidden','true');el.innerHTML='<svg viewBox="0 0 24 24">'+iconPaths[name]+'</svg>';visual.appendChild(el);};
  addObject('scales','ga-legal-object--scales');addObject('gavel','ga-legal-object--gavel');addObject('book','ga-legal-object--book');
 }
})();

/* Hero kinetic depth: perspective parallax on layered visual, scroll drift and orbiting glyph */
(() => {
 const hero=document.querySelector('.hero');const visual=document.querySelector('.hero-visual');
 if(!hero||!visual)return;
 if(!hero.querySelector('.ga-hero-index')){
  const index=document.createElement('div');index.className='ga-hero-index';index.textContent='01 — COUNSEL / ADVOCACY / RESOLUTION';hero.appendChild(index);
 }
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(!reduced&&window.matchMedia('(pointer:fine)').matches){
  hero.addEventListener('mousemove',e=>{
   const r=hero.getBoundingClientRect();const px=(e.clientX-r.left)/r.width-.5;const py=(e.clientY-r.top)/r.height-.5;
   visual.style.transform='rotateY('+(-px*8)+'deg) rotateX('+(py*7)+'deg) rotateZ(0deg)';
   const canvas=visual.querySelector('#ga-geometry');if(canvas)canvas.style.transform='translate('+(-px*22)+'px,'+(-py*18)+'px) scale(1.04)';
  });
  hero.addEventListener('mouseleave',()=>{visual.style.transform='';const canvas=visual.querySelector('#ga-geometry');if(canvas)canvas.style.transform='';});
 }
})();
