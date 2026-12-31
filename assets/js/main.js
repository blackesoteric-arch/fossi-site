document.documentElement.classList.add('js');
(function(){
 const button=document.querySelector('[data-menu]'),nav=document.getElementById('mobile-nav');
 function closeMenu(restoreFocus=false){if(!button||!nav)return;nav.classList.remove('open');button.setAttribute('aria-expanded','false');if(restoreFocus)button.focus();}
 if(button&&nav){
  button.addEventListener('click',()=>{const open=nav.classList.toggle('open');button.setAttribute('aria-expanded',String(open));});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open'))closeMenu(true);});
  nav.addEventListener('click',e=>{if(e.target.closest('a'))closeMenu();});
  window.matchMedia('(min-width:901px)').addEventListener('change',e=>{if(e.matches)closeMenu();});
 }
 const copy=document.querySelector('[data-copy]');
 if(copy){copy.addEventListener('click',async()=>{
  const example=document.querySelector('[data-example]'),status=document.querySelector('[data-copy-status]');
  if(!example||!status)return;
  try{await navigator.clipboard.writeText(example.textContent.trim());status.textContent=copy.dataset.success;}
  catch{status.textContent=copy.dataset.failure;}
 });}
})();

// Animate below-fold introductions once, without hiding content before entry.
(function () {
  if (!('IntersectionObserver' in window)) return;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const headings = document.querySelectorAll('main section .section-head');
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      if (!reducedMotion.matches && !entry.target.contains(document.activeElement)) {
        entry.target.classList.add('motion-enter');
      }
    }
  }, { threshold: 0.2 });

  for (const heading of headings) {
    if (heading.getBoundingClientRect().top >= window.innerHeight - 60) {
      observer.observe(heading);
    }
  }
})();

// The native disclosure is the fallback for reduced motion and without JS.
(function () {
  if (!Element.prototype.animate) return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

  const header = document.querySelector('.header');

  for (const details of document.querySelectorAll('.motion-disclosure')) {
    const summary = details.querySelector('summary');
    const panel = details.querySelector('.motion-panel');
    const body = details.querySelector('.motion-panel-body');
    const close = details.querySelector('.motion-close');
    let opening = details.open;
    let running = [];

    function clearAnimations() {
      for (const animation of running) animation.cancel();
      running = [];
      panel.style.removeProperty('overflow');
    }

    function keepSummaryVisible() {
      requestAnimationFrame(() => {
        if (details.open || document.activeElement !== summary) return;
        const rect = summary.getBoundingClientRect();
        const top = Math.max(0, header?.getBoundingClientRect().bottom ?? 0);
        const bottom = window.innerHeight;
        const gap = 6;
        if (rect.top < top) {
          window.scrollBy({ top: rect.top - top - gap, behavior: 'instant' });
        } else if (rect.bottom > bottom) {
          window.scrollBy({ top: rect.bottom - bottom + gap, behavior: 'instant' });
        }
      });
    }

    function toggle(open, returnFocus) {
      if (returnFocus) summary.focus({ preventScroll: true });
      const height = details.open ? panel.getBoundingClientRect().height : 0;
      opening = open;
      clearAnimations();
      if (reduced.matches) {
        details.open = open;
        if (!open) keepSummaryVisible();
        return;
      }

      details.open = true;
      const duration = open ? 540 : 400;
      const easing = 'cubic-bezier(.22,.61,.36,1)';
      const endHeight = open ? body.getBoundingClientRect().height : 0;
      panel.style.overflow = 'hidden';
      const slide = panel.animate(
        [{ height: height + 'px' }, { height: endHeight + 'px' }],
        { duration, easing, fill: 'both' }
      );
      running = [
        slide,
        body.animate(
          open
            ? [{ opacity: .48, transform: 'translateY(30px)' }, { opacity: 1, transform: 'none' }]
            : [{ opacity: 1, transform: 'none' }, { opacity: .48, transform: 'translateY(-20px)' }],
          { duration, easing, fill: 'both' }
        )
      ];
      slide.onfinish = () => {
        details.open = opening;
        clearAnimations();
        if (!opening) keepSummaryVisible();
      };
    }

    close.hidden = false;
    summary.addEventListener('click', (event) => {
      event.preventDefault();
      toggle(!opening, false);
    });
    close.addEventListener('click', () => toggle(false, true));
    details.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && details.open) {
        event.preventDefault();
        toggle(false, true);
      }
    });
    reduced.addEventListener('change', () => {
      clearAnimations();
      details.open = opening;
      if (!opening) keepSummaryVisible();
    });
  }
})();

// WD-DEMO-06: local simulations; blocking requires explicit fictional confirmation.
(function () {
  for (const demo of document.querySelectorAll('[data-demo]')) {
    const controls = demo.querySelector('.demo-controls');
    const choices = [...demo.querySelectorAll('[data-demo-select]')];
    const cases = [...demo.querySelectorAll('[data-demo-case]')];
    if (!controls || choices.length !== cases.length || !choices.length) continue;
    function show(index) {
      choices.forEach((choice, i) => choice.setAttribute('aria-pressed', String(i === index)));
      cases.forEach((record, i) => { record.hidden = i !== index; });
    }
    for (const [i, choice] of choices.entries()) choice.addEventListener('click', () => show(i));
    for (const record of cases) {
      const actions = record.querySelector('.demo-actions');
      const status = actions.querySelector('[data-demo-status]');
      const requiresConfirmation = record.dataset.demoBlocked === 'true';
      const confirmation = record.querySelector('[data-demo-confirm]');
      const blockExplanation = record.querySelector('[data-block-explanation]');
      const ready = record.querySelector('[data-demo-ready]');
      let verified = !requiresConfirmation;
      function updateStatus(state) {
        status.textContent = status.dataset[state];
        status.dataset.state = state;
      }
      function lock() {
        verified = false;
        ready.hidden = true;
        actions.hidden = true;
        blockExplanation.hidden = false;
        confirmation.hidden = false;
        updateStatus('pending');
      }
      if (requiresConfirmation) {
        if (!confirmation || !blockExplanation || !ready) continue;
        lock();
        confirmation.addEventListener('click', () => {
          verified = true;
          blockExplanation.hidden = true;
          ready.hidden = false;
          actions.hidden = false;
          updateStatus('pending');
          actions.querySelector('[data-demo-action="approved"]').focus();
        });
      } else actions.hidden = false;
      for (const button of actions.querySelectorAll('[data-demo-action]')) {
        button.addEventListener('click', () => {
          if (!verified) return;
          const state = button.dataset.demoAction;
          if (requiresConfirmation && state === 'pending') {
            lock();
            confirmation.focus();
            return;
          }
          updateStatus(state);
        });
      }
    }
    show(0);
    controls.hidden = false;
  }
})();
