// Header menu, drop-down, scroll reveal and forms. No dependencies.

// ---- Light / dark theme ----
const root = document.documentElement;
document.querySelectorAll<HTMLButtonElement>('[data-theme-toggle]').forEach((btn) => {
  const sync = () => {
    const light = root.getAttribute('data-theme') === 'light';
    const label = (light ? btn.dataset.labelDark : btn.dataset.labelLight) ?? '';
    btn.setAttribute('aria-label', label);
    btn.title = label;
    btn.setAttribute('aria-pressed', String(light));
  };
  sync();
  btn.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('opd-theme', next); } catch { /* private mode */ }
    sync();
  });
});

// ---- Mobile menu ----
const header = document.getElementById('site-header');
const menuButton = header?.querySelector<HTMLButtonElement>('[data-menu-button]');
menuButton?.addEventListener('click', () => {
  const open = !header!.classList.contains('menu-open');
  header!.classList.toggle('menu-open', open);
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.querySelector('[data-label-open]')?.toggleAttribute('hidden', open);
  menuButton.querySelector('[data-label-close]')?.toggleAttribute('hidden', !open);
  document.body.style.overflow = open ? 'hidden' : '';
});

// Close the phone menu when a link inside it is followed (same-page sections included).
header?.querySelectorAll<HTMLAnchorElement>('.main-nav a').forEach((a) => {
  a.addEventListener('click', () => {
    if (!header.classList.contains('menu-open')) return;
    header.classList.remove('menu-open');
    menuButton?.setAttribute('aria-expanded', 'false');
    menuButton?.querySelector('[data-label-open]')?.removeAttribute('hidden');
    menuButton?.querySelector('[data-label-close]')?.setAttribute('hidden', '');
    document.body.style.overflow = '';
  });
});

// ---- Drop-down panels (click / keyboard; hover handled in CSS on wide screens) ----
document.querySelectorAll<HTMLElement>('[data-dropdown]').forEach((item) => {
  const trigger = item.querySelector<HTMLButtonElement>('.nav-trigger')!;
  const setOpen = (open: boolean) => {
    item.classList.toggle('open', open);
    trigger.setAttribute('aria-expanded', String(open));
  };
  trigger.addEventListener('click', () => setOpen(!item.classList.contains('open')));
  item.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      setOpen(false);
      trigger.focus();
    }
    if (e.key === 'ArrowDown' && document.activeElement === trigger) {
      e.preventDefault();
      setOpen(true);
      item.querySelector<HTMLAnchorElement>('.nav-panel a')?.focus();
    }
  });
  item.addEventListener('focusout', (e) => {
    if (!item.contains(e.relatedTarget as Node)) setOpen(false);
  });
  document.addEventListener('click', (e) => {
    if (!item.contains(e.target as Node)) setOpen(false);
  });
});

// Keep the reader's place when switching language.
document.querySelectorAll<HTMLAnchorElement>('[data-lang-link]').forEach((a) => {
  a.addEventListener('click', () => {
    if (location.hash) a.href = a.href.split('#')[0] + location.hash;
  });
});

// ---- Reveal on scroll (design system Reveal: rise) ----
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const revealEls = document.querySelectorAll<HTMLElement>('.reveal');
if (reduce || !('IntersectionObserver' in window)) {
  revealEls.forEach((el) => el.classList.add('in'));
} else {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target as HTMLElement;
          const siblings = Array.from(el.parentElement?.children ?? []).filter((c) => c.classList.contains('reveal'));
          el.style.transitionDelay = `${Math.min(siblings.indexOf(el), 5) * 70}ms`;
          el.classList.add('in');
          io.unobserve(el);
        }
      });
    },
    { threshold: 0.15 },
  );
  revealEls.forEach((el) => io.observe(el));
}

// ---- Forms ----
document.querySelectorAll<HTMLFormElement>('form[data-opd-form]').forEach((form) => {
  const status = form.querySelector<HTMLElement>('.form-status')!;
  const button = form.querySelector<HTMLButtonElement>('button[type="submit"]');
  const show = (msg: string, ok: boolean) => {
    status.textContent = msg;
    status.className = `form-status show ${ok ? 'ok' : 'err'}`;
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const fields: Record<string, string> = {};
    data.forEach((v, k) => {
      if (typeof v === 'string') fields[k] = fields[k] ? `${fields[k]}, ${v}` : v;
    });
    const { endpoint, email, subject, success } = form.dataset;

    if (!endpoint) {
      // No form service yet: open the visitor's email app with everything written out.
      const labels = new Map<string, string>();
      form.querySelectorAll<HTMLLabelElement>('label[for]').forEach((l) => {
        const input = form.querySelector<HTMLInputElement>(`#${CSS.escape(l.htmlFor)}`);
        if (input?.name) labels.set(input.name, l.textContent?.trim() ?? input.name);
      });
      const lines = Object.entries(fields)
        .filter(([k]) => !['form', 'language'].includes(k))
        .map(([k, v]) => `${labels.get(k) ?? k}: ${v}`);
      const body = `${lines.join('\n')}\n\n— ${location.href}`;
      window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject ?? '')}&body=${encodeURIComponent(body)}`;
      show(form.dataset.mailtoNote ?? '', true);
      return;
    }

    const label = button?.textContent;
    if (button) {
      button.disabled = true;
      button.textContent = form.dataset.sending ?? '…';
    }
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...fields, _subject: subject }),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      show(success ?? '', true);
    } catch {
      show(form.dataset.error ?? '', false);
    } finally {
      if (button) {
        button.disabled = false;
        button.textContent = label ?? '';
      }
    }
  });
});
