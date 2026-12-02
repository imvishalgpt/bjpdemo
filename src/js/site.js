// animated counters
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);
    const n=+e.target.dataset.n;let c=0;const st=Math.max(1,Math.ceil(n/60));
    const t=setInterval(()=>{c=Math.min(n,c+st);e.target.textContent=c.toLocaleString()+"+";if(c>=n)clearInterval(t)},25)}),{threshold:.5});
  document.querySelectorAll("[data-n]").forEach(el=>io.observe(el));
import { CONFIG } from "../config.js";
const wa=document.querySelector('a[href^="https://wa.me/"]'); if(wa) wa.href=`https://wa.me/${CONFIG.WHATSAPP_NUMBER}`;
