/**
 * Contact: turns the form into an email in the visitor's own mail app. Nothing is sent
 * or stored by the site. Windows drops mailto: addresses longer than about 2000
 * characters (a few hundred Korean letters once encoded), so a long message is copied
 * instead and the mail opens with only the subject. If copying is not allowed either,
 * the message is shown so it can be selected by hand.
 */
import { lang } from './chrome';

const MAX_MAILTO = 1900;

async function copy(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

/* the small "Copy" beside the address */
document.querySelectorAll<HTMLButtonElement>('[data-copy-mail]').forEach((b) => {
  let t = 0;
  b.addEventListener('click', async () => {
    if (!(await copy(b.dataset.copyMail!))) return;
    b.classList.add('is-copied');
    clearTimeout(t);
    t = window.setTimeout(() => b.classList.remove('is-copied'), 2400);
  });
});

const form = document.querySelector<HTMLFormElement>('[data-contact]');
if (form) {
  const to = form.dataset.contact!;
  const after = form.querySelector<HTMLElement>('[data-after]')!;
  const out = form.querySelector<HTMLTextAreaElement>('[data-out]')!;
  const again = form.querySelector<HTMLButtonElement>('[data-copy-message]')!;

  /** Subject and message in the language the visitor is reading. */
  const compose = () => {
    const l = lang();
    const val = (n: string) => (form.elements.namedItem(n) as HTMLInputElement | HTMLTextAreaElement).value.trim();
    const kind = form.querySelector<HTMLInputElement>('input[name="kind"]:checked')?.dataset[l];
    const rows: [string, string | undefined][] = [
      [l === 'ko' ? '종류' : 'About', kind],
      [l === 'ko' ? '이름·소속' : 'From', val('name')],
      [l === 'ko' ? '일정' : 'Schedule', val('schedule')],
      [l === 'ko' ? '예산' : 'Budget', val('budget')],
    ];
    const subject = `[gollshow] ${[kind, val('name')].filter(Boolean).join(' — ')}`;
    const head = rows.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`);
    const body = `${head.join('\n')}\n\n${val('message')}`.replace(/\r?\n/g, '\r\n');
    return { subject, body };
  };

  const say = (state: 'opened' | 'long' | 'copied' | 'select', body: string) => {
    after.hidden = false;
    after.dataset.state = state;
    out.hidden = state !== 'select';
    if (state === 'select') {
      out.value = body;
      out.focus();
      out.select();
    }
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const { subject, body } = compose();
    const short = `mailto:${to}?subject=${encodeURIComponent(subject)}`;
    const full = `${short}&body=${encodeURIComponent(body)}`;
    if (full.length <= MAX_MAILTO) {
      location.href = full;
      say('opened', body);
    } else {
      const ok = await copy(body);
      location.href = short;
      say(ok ? 'long' : 'select', body);
    }
  });

  again.addEventListener('click', async () => {
    const { body } = compose();
    say((await copy(body)) ? 'copied' : 'select', body);
  });
}
