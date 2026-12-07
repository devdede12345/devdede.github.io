// 日记页：用访客回答的答案推导密钥，在浏览器里解密 vault.json。
// 推导与加密参数必须与 scripts/diary_vault.py 一致。
(() => {
  const root = document.getElementById('diary-vault');
  if (!root) return;

  const form = root.querySelector('.diary-form');
  const hint = root.querySelector('.diary-hint');
  const box = root.querySelector('.diary-questions');
  const button = form.querySelector('button[type="submit"]');
  const error = root.querySelector('.diary-error');
  const content = root.querySelector('.diary-content');
  const list = root.querySelector('.diary-entries');
  const SESSION_KEY = 'diary-key';
  const fromB64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
  const toB64 = (b) => btoa(String.fromCharCode(...new Uint8Array(b)));
  // 与 diary_vault.py 一致：NFKC、小写、中文输入法的【】、视为 []\、去掉所有空白
  const normalize = (s) => s.normalize('NFKC').toLowerCase()
    .replace(/【/g, '[').replace(/】/g, ']').replace(/、/g, '\\').replace(/\s+/g, '');
  let vault;

  async function deriveKey(answers) {
    const secret = new TextEncoder().encode(answers.map(normalize).join('\u001f'));
    const base = await crypto.subtle.importKey('raw', secret, 'PBKDF2', false, ['deriveBits']);
    return crypto.subtle.deriveBits(
      { name: 'PBKDF2', hash: vault.kdf.hash, iterations: vault.kdf.iterations, salt: fromB64(vault.kdf.salt) },
      base, 256);
  }

  async function decrypt(rawKey) {
    const key = await crypto.subtle.importKey('raw', rawKey, 'AES-GCM', false, ['decrypt']);
    const plain = await crypto.subtle.decrypt(
      { name: 'AES-GCM', iv: fromB64(vault.cipher.iv), additionalData: new TextEncoder().encode(vault.cipher.aad) },
      key, fromB64(vault.ciphertext));
    return JSON.parse(new TextDecoder().decode(plain));
  }

  function show(data) {
    list.innerHTML = '';
    for (const entry of data.entries) {
      const article = document.createElement('article');
      article.className = 'diary-entry';
      article.id = `d-${entry.date}`;
      const h2 = document.createElement('h2');
      h2.textContent = entry.date;
      article.append(h2);
      article.insertAdjacentHTML('beforeend', entry.html);
      list.append(article);
    }
    root.querySelector('.diary-count').textContent = `共 ${data.entries.length} 篇 · 更新于 ${vault.updated}`;
    form.hidden = true;
    content.hidden = false;
    calendar.init(data.entries.map((e) => e.date));
  }

  // 左下角小日历：写了日记的日子点亮，点击跳到那篇
  const calendar = (() => {
    const title = root.querySelector('.diary-cal-title');
    const grid = root.querySelector('.diary-cal-grid');
    const pad = (n) => String(n).padStart(2, '0');
    const iso = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
    let written = new Set();
    let month;   // 当月 1 号

    function render() {
      title.textContent = `${month.getFullYear()} 年 ${month.getMonth() + 1} 月`;
      grid.innerHTML = '';
      for (const w of ['一', '二', '三', '四', '五', '六', '日']) {
        const el = document.createElement('span');
        el.className = 'diary-cal-week';
        el.textContent = w;
        grid.append(el);
      }
      const lead = (month.getDay() + 6) % 7;   // 周一为一周第一天
      for (let i = 0; i < lead; i++) grid.append(document.createElement('span'));
      const days = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
      const today = iso(new Date());
      for (let d = 1; d <= days; d++) {
        const key = iso(new Date(month.getFullYear(), month.getMonth(), d));
        const el = document.createElement(written.has(key) ? 'button' : 'span');
        el.textContent = d;
        el.className = 'diary-cal-day';
        if (key === today) el.classList.add('is-today');
        if (written.has(key)) {
          el.type = 'button';
          el.classList.add('is-written');
          el.title = key;
          el.addEventListener('click', () => {
            const target = document.getElementById(`d-${key}`);
            target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            target?.classList.remove('is-flash');
            void target?.offsetWidth;
            target?.classList.add('is-flash');
          });
        }
        grid.append(el);
      }
    }

    root.querySelector('.diary-cal-prev').addEventListener('click', () => {
      month = new Date(month.getFullYear(), month.getMonth() - 1, 1);
      render();
    });
    root.querySelector('.diary-cal-next').addEventListener('click', () => {
      month = new Date(month.getFullYear(), month.getMonth() + 1, 1);
      render();
    });

    return {
      init(dates) {
        written = new Set(dates);
        const latest = dates.length ? new Date(`${dates[0]}T00:00`) : new Date();
        month = new Date(latest.getFullYear(), latest.getMonth(), 1);
        render();
      },
    };
  })();

  function lock() {
    sessionStorage.removeItem(SESSION_KEY);
    list.innerHTML = '';
    content.hidden = true;
    form.hidden = false;
    form.reset();
    box.querySelector('input')?.focus();
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    error.textContent = '';
    const answers = [...box.querySelectorAll('input')].map((i) => i.value);
    if (answers.some((a) => !normalize(a))) {
      error.textContent = '每个问题都要回答。';
      return;
    }
    button.disabled = true;
    button.textContent = '正在验证……';
    try {
      const rawKey = await deriveKey(answers);
      const data = await decrypt(rawKey);
      sessionStorage.setItem(SESSION_KEY, toB64(rawKey));
      show(data);
    } catch (e) {
      error.textContent = e.name === 'OperationError' ? '答案不对，再想想？' : `出错了：${e.message}`;
    } finally {
      button.disabled = false;
      button.textContent = '打开日记';
    }
  });
  root.querySelector('.diary-lock').addEventListener('click', lock);

  (async () => {
    if (!window.crypto?.subtle) {
      hint.textContent = '当前浏览器不支持解密（需要 HTTPS 和较新的浏览器）。';
      return;
    }
    try {
      const res = await fetch(new URL('vault.json', location.href), { cache: 'no-cache' });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      vault = await res.json();
    } catch (e) {
      hint.textContent = `日记加载失败：${e.message}`;
      return;
    }
    hint.textContent = vault.hint;
    vault.questions.forEach((q, i) => {
      const label = document.createElement('label');
      label.className = 'diary-question';
      label.innerHTML = '<span></span><input type="text" spellcheck="false">';
      label.querySelector('span').textContent = `${i + 1}. ${q}`;
      box.append(label);
    });
    button.disabled = false;
    const saved = sessionStorage.getItem(SESSION_KEY);
    if (saved) {
      try { show(await decrypt(fromB64(saved))); } catch { sessionStorage.removeItem(SESSION_KEY); }
    }
  })();
})();
