(function(){
  const c=window.ACREDIT;
  const path=location.pathname.split('/').pop()||'index.html';
  const nav=[['index.html','Início'],['sobre.html','A empresa'],['servicos.html','Serviços'],['seguranca.html','Segurança'],['contato.html','Contato']];
  const header=document.querySelector('[data-site-header]');
  if(header) header.innerHTML=`
  <div class="topbar"><div class="container topbar-inner"><span>Atendimento digital em todo o Brasil e presencial no Rio de Janeiro</span><div><a href="tel:${c.telefoneLink}">${c.telefone}</a><a href="mailto:${c.email}">${c.email}</a></div></div></div>
  <header class="header"><div class="container nav">
    <a class="brand" href="index.html" aria-label="Acredit Promotora"><span class="brand-mark">A</span><span><b>Acredit</b><small>Consultoria Financeira</small></span></a>
    <button class="menu-toggle" aria-label="Abrir menu" aria-expanded="false">☰</button>
    <nav class="menu">${nav.map(([u,l])=>`<a ${path===u?'aria-current="page"':''} href="${u}">${l}</a>`).join('')}<a class="menu-cta" href="simulacao.html">Fazer uma simulação</a></nav>
  </div></header>`;
  const footer=document.querySelector('[data-site-footer]');
  if(footer) footer.innerHTML=`<footer class="footer"><div class="container"><div class="footer-grid">
    <div><a class="brand brand-light" href="index.html"><span class="brand-mark">A</span><span><b>Acredit</b><small>Consultoria Financeira</small></span></a><p>Atendimento humanizado, transparente e acompanhado do primeiro contato até a conclusão do processo.</p></div>
    <div><h3>Navegação</h3>${nav.map(([u,l])=>`<a href="${u}">${l}</a>`).join('')}<a href="simulacao.html">Simulação</a></div>
    <div><h3>Canais oficiais</h3><a href="tel:${c.telefoneLink}">${c.telefone}</a><a href="https://wa.me/${c.whatsapp}" target="_blank" rel="noopener">WhatsApp oficial</a><a href="mailto:${c.email}">${c.email}</a><a href="${c.instagram}" target="_blank" rel="noopener">${c.instagramUser}</a></div>
    <div><h3>Empresa</h3><span>${c.endereco}</span><span>${c.horario}</span><span>CNPJ ${c.cnpj}</span></div>
  </div><div class="footer-bottom"><span>© ${new Date().getFullYear()} Acredit Promotora. Todos os direitos reservados.</span><div><a href="politica-de-privacidade.html">Privacidade</a><a href="termos-de-uso.html">Termos de uso</a></div></div></div></footer>`;
  document.body.insertAdjacentHTML('beforeend',`<a class="whatsapp-float" aria-label="WhatsApp oficial" href="https://wa.me/${c.whatsapp}?text=${encodeURIComponent('Olá, vim pelo site da Acredit e gostaria de atendimento.')}" target="_blank" rel="noopener">WA</a>`);
  const btn=document.querySelector('.menu-toggle'),menu=document.querySelector('.menu');
  btn?.addEventListener('click',()=>{const open=menu.classList.toggle('open');btn.setAttribute('aria-expanded',open);btn.textContent=open?'×':'☰';});
  document.querySelectorAll('[data-phone]').forEach(e=>e.textContent=c.telefone);
  document.querySelectorAll('[data-phone-link]').forEach(e=>e.href='tel:'+c.telefoneLink);
  document.querySelectorAll('[data-whatsapp-link]').forEach(e=>e.href='https://wa.me/'+c.whatsapp);
  document.querySelectorAll('[data-email]').forEach(e=>e.textContent=c.email);
  document.querySelectorAll('[data-email-link]').forEach(e=>e.href='mailto:'+c.email);
  document.querySelectorAll('.reveal').forEach((e,i)=>{e.style.transitionDelay=Math.min(i*45,250)+'ms';});
  const io=new IntersectionObserver(es=>es.forEach(x=>x.isIntersecting&&x.target.classList.add('visible')),{threshold:.12});
  document.querySelectorAll('.reveal').forEach(e=>io.observe(e));
  document.querySelectorAll('form[data-whatsapp-form]').forEach(form=>form.addEventListener('submit',ev=>{
    ev.preventDefault(); const fd=new FormData(form); const lines=['Olá, gostaria de fazer uma simulação pela Acredit.'];
    for(const [k,v] of fd.entries()) if(v) lines.push(`${k}: ${v}`);
    window.open(`https://wa.me/${c.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`,'_blank','noopener');
  }));
})();
