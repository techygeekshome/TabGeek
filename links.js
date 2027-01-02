// The line at the foot of the page: Guides, and "See what's new" once after an update.
// It is all built in. Nothing is fetched, and a page on our website opens only when you click it.
// The links say which extension they came from, so we can count visits. They say nothing about you.
(() => {
  const NAME = 'tabgeek', PAGE = 'browser-extensions/tabgeek/';
  const GUIDES = [
    ["Speed up Chrome", "how-to-speed-up-google-chrome/"],
    ["Speed up an old laptop", "speed-up-old-laptop/"],
    ['Fix the Chrome "Aw, Snap!" crash', "google-chromeaw-snap-crash/"],
    ["Snap layouts and two screens", "windows-11-snap-layouts-and-multi-monitor-tips-for-power-users/"],
    ["Speed up Windows 11", "how-to-speed-up-windows-11/"],
    ['More guides at techygeekshome.info', ''],
  ];

  function label(href, place) {
    const u = new URL(href);
    if (u.origin !== 'https://techygeekshome.info' || u.searchParams.has('utm_source')) return href;
    for (const [k, v] of [['source', 'app'], ['medium', 'referral'], ['campaign', NAME], ['content', place]]) u.searchParams.set('utm_' + k, v);
    return u.href;
  }
  function link(text, path, place) {
    const a = document.createElement('a');
    a.textContent = text;
    a.href = label('https://techygeekshome.info/' + path, place);
    a.target = '_blank';
    a.rel = 'noopener';
    a.style.color = 'inherit';
    return a;
  }

  // Links already in the page, and ones added later, are labelled as they are clicked.
  for (const type of ['click', 'auxclick']) document.addEventListener(type, (e) => {
    const a = e.target.closest && e.target.closest('a[href^="https://techygeekshome.info"]');
    if (a) a.href = label(a.href, 'about');
  }, true);

  const box = document.createElement('div');
  box.id = 'tgh-links';
  box.style.cssText = 'margin:10px 16px 14px;font-size:12px;line-height:1.5;opacity:.85';
  const guides = document.createElement('details');
  const title = document.createElement('summary');
  title.textContent = 'Guides';
  title.style.cssText = 'cursor:pointer;width:max-content';
  const list = document.createElement('ul');
  list.style.cssText = 'margin:6px 0 0;padding-left:18px';
  for (const [text, path] of GUIDES) {
    const li = document.createElement('li');
    li.append(link(text, path, 'guides'));
    list.append(li);
  }
  guides.append(title, list);
  box.append(guides);
  document.body.append(box);

  // background.js sets whatsNew when an update is installed.
  chrome.storage.local.get('whatsNew').then(({ whatsNew }) => {
    if (!whatsNew) return;
    const a = link("See what's new", PAGE, 'whats-new');
    a.style.cssText += ';display:block;width:max-content;margin-bottom:6px;font-weight:600';
    a.addEventListener('click', () => { chrome.storage.local.remove('whatsNew'); setTimeout(() => a.remove()); });
    box.prepend(a);
  });
})();
