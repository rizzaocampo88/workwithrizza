(() => {
  const section = document.querySelector('#blog-comments');
  if (section) {
    const form = section.querySelector('form'), status = section.querySelector('#comment-status'), list = section.querySelector('#comment-list');
    const article = section.dataset.article.split('/').filter(Boolean).pop();
    const endpoint = section.dataset.endpoint;
    const name = form.elements.namedItem('name'), anon = form.elements.namedItem('anonymous');
    anon.addEventListener('change', () => { name.disabled = anon.checked; name.required = !anon.checked; });
    const load = async () => {
      try {
        const response = await fetch(endpoint + '?article_id=' + encodeURIComponent(article), {credentials:'omit', cache:'no-store'});
        const data = await response.json();
        if (!data.success) throw Error();
        list.replaceChildren();
        section.querySelector('#comment-count').textContent = '(' + data.comments.length + ')';
        for (const c of data.comments) {
          const entry = document.createElement('div'); entry.className = 'comment-entry';
          const author = document.createElement('strong'); author.textContent = c.name;
          const date = document.createElement('small'); date.textContent = ' · ' + new Date(c.date).toLocaleDateString();
          const body = document.createElement('p'); body.textContent = c.comment;
          entry.append(author,date,body); list.append(entry);
        }
        form.hidden = !data.enabled || data.closed || section.dataset.closed === 'true';
        status.textContent = form.hidden ? 'New comments are closed.' : '';
        if (!data.comments.length) list.textContent = 'No approved comments yet.';
      } catch { form.hidden = true; status.textContent = 'Comments are temporarily unavailable.'; }
    };
    form.addEventListener('submit', async event => {
      event.preventDefault(); const button = form.querySelector('button'); button.disabled = true;
      const f = form.elements;
      try {
        const response = await fetch(endpoint, {method:'POST', credentials:'omit', headers:{'Content-Type':'text/plain;charset=UTF-8'}, body:JSON.stringify({article_id:article,name:name.value,email:f.email.value,comment:f.comment.value,anonymous:anon.checked,consent:f.consent.checked,website:f.website.value})});
        const data = await response.json(); status.textContent = data.message || 'Unable to submit.';
        if (data.success) { form.reset(); anon.dispatchEvent(new Event('change')); }
      } catch { status.textContent = 'Submission could not be confirmed. Please try again later.'; }
      finally { button.disabled = false; }
    });
    load();
  }
  const rain = document.querySelector('#punch-rain');
  if (!rain || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const key = 'punch-rain-seen';
  try { if (sessionStorage.getItem(key)) return; } catch {}
const urls=["punchkun-frames/frame-00.png", "punchkun-frames/frame-01.png", "punchkun-frames/frame-02.png", "punchkun-frames/frame-03.png", "punchkun-frames/frame-04.png", "punchkun-frames/frame-05.png", "punchkun-frames/frame-06.png", "punchkun-frames/frame-07.png", "punchkun-frames/frame-08.png", "punchkun-frames/frame-09.png", "punchkun-frames/frame-10.png", "punchkun-frames/frame-11.png"].map(path=>new URL(path,rain.dataset.image.startsWith("http")?rain.dataset.image:new URL(rain.dataset.image,location.href)).href), durations=[330, 330, 330, 330, 330, 330, 330, 330, 330, 330, 330, 330];const images=urls.map(src=>{const i=new Image();i.src=src;return i});const c=document.createElement('canvas'); rain.append(c); const ctx=c.getContext('2d');let w,h,d;function resize(){w=innerWidth;h=innerHeight;d=Math.min(devicePixelRatio,2);c.width=w*d;c.height=h*d;ctx.setTransform(d,0,0,d,0,0)}resize();addEventListener('resize',resize);function pose(ms){let t=ms%durations.reduce((a,b)=>a+b,0);for(let i=0;i<durations.length;i++){if(t<durations[i])return images[i];t-=durations[i]}return images[0]}function draw(im,x,y,s){ctx.drawImage(im,x,y,s,s*im.height/im.width)}const clamp=x=>Math.max(0,Math.min(1,x));
const ease=x=>1-Math.pow(1-clamp(x),3);
const rand=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const b=document.createElement('canvas'),g=b.getContext('2d',{willReadFrequently:true});
let cache=new Map();
function pixels(im){if(cache.has(im))return cache.get(im);b.width=180;b.height=Math.round(180*im.height/im.width);g.clearRect(0,0,b.width,b.height);g.drawImage(im,0,0,b.width,b.height);const data=g.getImageData(0,0,b.width,b.height).data;const a=[];for(let j=0;j<b.height;j++)for(let i=0;i<b.width;i++){let k=(j*b.width+i)*4;if(data[k+3]<40)continue;a.push({u:i/b.width,v:j/b.height,color:`rgb(${data[k]},${data[k+1]},${data[k+2]})`,alpha:data[k+3]/255,r:rand(k),r2:rand(k+17)})}cache.set(im,a);return a}
Promise.all(images.map(i=>i.decode())).then(()=>{const start=performance.now(); try {sessionStorage.setItem(key,"1")} catch {}function tick(now){const t=(now-start)/1000;ctx.clearRect(0,0,w,h);ctx.globalAlpha=1;
if(t>=1&&t<5){const mobile=w<768,n=mobile?30:50;const scale=Math.min(1,w/(mobile?360:900),h/(mobile?500:650));const drops=[];for(let i=0;i<n;i++){const depth=rand(i+4);const band=i%3;const bounds=mobile?[[40,55],[65,85],[95,120]]:[[60,85],[100,130],[150,200]];const [lo,hi]=bounds[band];const sh=(lo+(hi-lo)*depth)*scale;const s=sh*images[0].width/images[0].height;const duration=2.5-.45*band+rand(i+12)*.25;const delay=(i/(n-1))*1.15+rand(i+81)*.12;const q=(t-1-delay)/duration;if(q<0||q>=1)continue;const base=(.02+.96*rand(i+101))*w;const phase=rand(i+201)*Math.PI*2;const swing=Math.sin(q*(5+rand(i+301)*4)+phase);const x=base+swing*Math.min(sh*.3,w*.08);const y=-sh+q*(h+sh*2);drops.push({i,s,sh,x,y,angle:swing*Math.PI/12,ms:(t-1-delay)*1000+i*170})}drops.sort((a,b)=>a.s-b.s);for(const p of drops){ctx.save();ctx.translate(p.x,p.y+p.sh/2);ctx.rotate(p.angle);draw(pose(p.ms),-p.s/2,-p.sh/2,p.s);ctx.restore()}}
const s=Math.min(480,w*.82,h*.72),sh=s*images[0].height/images[0].width,x=(w-s)/2,y=(h-sh)/2;
if(t>=6&&t<12){const q=ease((t-6)/2);draw(t<8?images[0]:pose((t-8)*1000),x,-sh+(y+sh)*q,s)}
if(t>=12&&t<13){const q=clamp((t-12)),im=pose((t-8)*1000);const step=s/180;for(const p of pixels(im)){const release=.02+.76*p.v+.08*p.r;const f=clamp((q-release)/Math.min(.34,1-release));const lift=(70+210*p.r2)*f;ctx.globalAlpha=p.alpha*(1-f)*(1-Math.pow(q,5));ctx.fillStyle=p.color;const z=step*(1-.65*f);ctx.fillRect(x+p.u*s+(p.r-.5)*110*f,y+p.v*sh-lift,z+.25,z+.25)}}ctx.globalAlpha=1;
if(t>=12.5&&t<13){const q=clamp((t-12.5)/.5);const fontSize=Math.min(17,s*.047);const textY=y+sh*.62;ctx.save();ctx.font=`italic ${fontSize}px Georgia, serif`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#fff';ctx.globalAlpha=1-q;ctx.fillText('Gone too soon..',w/2,textY-12*q);ctx.restore();const tc=document.createElement('canvas');tc.width=Math.ceil(Math.min(w,400));tc.height=Math.ceil(fontSize*2);const tg=tc.getContext('2d');tg.font=`italic ${fontSize}px Georgia, serif`;tg.textAlign='center';tg.textBaseline='middle';tg.fillStyle='#fff';tg.fillText('Gone too soon..',tc.width/2,tc.height/2);const td=tg.getImageData(0,0,tc.width,tc.height).data;ctx.fillStyle='#fff';for(let j=0;j<tc.height;j+=2)for(let i=0;i<tc.width;i+=2){const k=(j*tc.width+i)*4;if(td[k+3]<60)continue;const f=clamp(q*1.5-rand(k)*.5);ctx.globalAlpha=td[k+3]/255*(1-f)*q;ctx.fillRect((w-tc.width)/2+i+(rand(k+1)-.5)*35*f,textY-tc.height/2+j-(20+65*rand(k+2))*f,1.5,1.5)}ctx.globalAlpha=1;}
if(t<13)requestAnimationFrame(tick);else {removeEventListener("resize",resize);rain.remove()}}requestAnimationFrame(tick)}).catch(()=>rain.remove());
})();
