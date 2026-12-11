// English / Kiswahili for every FrayOrder screen.
// One choice ('kw-lang') shared by all screens and tabs. Text is translated as it renders,
// so screen code stays in English. Dish names stay as printed on the café menu.
(() => {
  const KEY = 'kw-lang';
  const get = () => { try { return localStorage.getItem(KEY) || 'en'; } catch { return 'en'; } };
  let lang = get();

  // Whole-text matches (trimmed).
  const EXACT = {
    'Swipe.': 'Telezesha.', 'Tap.': 'Gusa.', 'Enjoy.': 'Furahia.', 'Tap a picture to add it.': 'Gusa picha kuiongeza.',
    'Swipe up': 'Telezesha juu', 'Waffles': 'Wafeli', 'Crepes': 'Krepe', 'Coffee': 'Kahawa', 'Cold': 'Baridi', 'Desserts': 'Vitindamlo',
    'Popular': 'Maarufu', 'Finished today': 'Imeisha leo', 'Options and note': 'Chaguo na maelezo', 'Anything to tell the kitchen?': 'Una la kuwaambia jikoni?', 'Allergy': 'Mzio', 'Add': 'Ongeza',
    'Your order': 'Oda yako', 'Menu': 'Menyu', 'Total': 'Jumla', 'How will you pay?': 'Utalipaje?', 'Pay later': 'Lipa baadaye',
    'Card': 'Kadi', 'Cash': 'Pesa taslimu', 'Your name': 'Jina lako', 'Later': 'Baadaye', 'Approve': 'Idhinisha',
    'Sent': 'Imetumwa', 'Waiter': 'Mhudumu', 'Kitchen': 'Jikoni', 'Ready': 'Tayari', 'Served': 'Imehudumiwa', 'Waiting': 'Inasubiri',
    'Accepted': 'Imehakikiwa', 'min': 'dak', 'Being made': 'Inapikwa', 'Enjoy': 'Karibu chakula', 'Not charged yet': 'Bado hujatozwa',
    'Receipt on your phone': 'Risiti iko kwenye simu yako', 'At your table': 'Mezani kwako', 'Your bill': 'Bili yako',
    'Pay when you are ready': 'Lipa ukiwa tayari', 'Something sweet?': 'Kitu kitamu?', 'How was it?': 'Ilikuwaje?', 'Add more': 'Ongeza zaidi',
    'Your waiter is coming': 'Mhudumu wako anakuja', 'They check the order with you before the kitchen starts': 'Atahakiki oda nawe kabla jikoni hawajaanza',
    'The kitchen is starting it': 'Jikoni wanaanza kuipika', 'On its way to you': 'Inakuja kwako', 'Collect at the counter': 'Chukua kaunta',
    'The kitchen accepted your order': 'Jikoni wamepokea oda yako', 'The kitchen accepted': 'Jikoni wamepokea', 'Your waiter is bringing it': 'Mhudumu wako anaileta',
    'Pay cash to your waiter': 'Lipa pesa taslimu kwa mhudumu wako', 'Your waiter brings the card machine': 'Mhudumu wako analeta mashine ya kadi',
    'Large': 'Kubwa', 'Regular': 'Kawaida', 'Meal deal': 'Ofa ya mlo',
    // waiter
    'Floor': 'Ukumbini', 'New orders': 'Oda mpya', 'Ready to serve': 'Tayari kupeleka', 'Take payment': 'Pokea malipo', 'In the kitchen': 'Jikoni',
    'Reject': 'Kataa', 'Accept': 'Kubali', 'Edit': 'Badilisha', 'Edit order': 'Badilisha oda', 'Change the dish': 'Badilisha chakula', 'Save changes': 'Hifadhi mabadiliko', 'Add a dish': 'Ongeza chakula', 'New dish': 'Chakula kipya', 'Change dish': 'Badilisha chakula', 'Add photo': 'Ongeza picha', 'Change photo': 'Badilisha picha',
    'Name': 'Jina', 'Short description': 'Maelezo mafupi', 'Price (TSh)': 'Bei (TSh)', 'Minutes to make': 'Dakika za kupika', 'Section': 'Sehemu',
    'Show the "Popular" tag': 'Onyesha alama ya "Maarufu"', 'Save': 'Hifadhi', 'Yes, remove': 'Ndiyo, ondoa', 'Put the sample menu back': 'Rudisha menyu ya mfano',
    'Give the dish a name.': 'Kipe chakula jina.', 'Type the price in shillings.': 'Andika bei kwa shilingi.', 'Type how many minutes it takes to make.': 'Andika dakika za kukipika.',
    'Could not save on this device.': 'Imeshindikana kuhifadhi kwenye kifaa hiki.', 'This device is full of photos. Remove a photo or use a smaller one.': 'Kifaa hiki kimejaa picha. Ondoa picha au tumia ndogo zaidi.', 'Remove': 'Ondoa', 'Out of stock': 'Imeisha', 'Added': 'Imeongezwa', 'Changed after paying': 'Imebadilishwa baada ya kulipa', 'The order changed after it was paid.': 'Oda imebadilishwa baada ya kulipwa.', 'Pay at the end': 'Lipa mwisho', 'Cash received': 'Pesa imepokelewa', 'Card paid': 'Kadi imelipwa',
    'No orders waiting': 'Hakuna oda zinazosubiri', 'Nothing ready yet': 'Bado hakuna kilicho tayari', 'No bills to collect': 'Hakuna bili za kukusanya',
    'Kitchen is clear': 'Jikoni hakuna oda', 'Kitchen to start': 'Jikoni kuanza', 'Just now': 'Sasa hivi',
    'A dish has run out': 'Chakula kimeisha', 'Wrong table': 'Meza si sahihi', 'Duplicate order': 'Oda imejirudia', 'Other': 'Sababu nyingine', 'Back': 'Rudi',
    // kitchen
    'Pending': 'Zinasubiri', 'New': 'Mpya', 'Making': 'Zinapikwa', 'Cooking': 'Zinapikwa', 'Avg make': 'Wastani', 'Start': 'Anza',
    "Can't make this order": 'Hatuwezi kupika oda hii', 'Cancelled by the kitchen': 'Imeghairiwa na jikoni', 'Guest told': 'Mgeni ameambiwa', 'Not charged': 'Hajatozwa', 'Cancelled': 'Imeghairiwa',
    'Collected': 'Imechukuliwa', 'Mark out of stock': 'Weka imeisha', 'Cancel': 'Ghairi', 'Out of stock': 'Imeisha',
    'Nothing waiting': 'Hakuna inayosubiri', 'No new orders': 'Hakuna oda mpya', 'Nothing cooking': 'Hakuna kinachopikwa', 'All served': 'Zote zimehudumiwa',
    'Up next': 'Zinazofuata', 'Nothing yet. New orders appear here.': 'Bado hakuna. Oda mpya zitaonekana hapa.', 'Nothing cooking.': 'Hakuna kinachopikwa.', 'All served.': 'Zote zimehudumiwa.',
    'On collection screen': 'Iko kwenye skrini ya kuchukua', 'Tap a dish if it has run out.': 'Gusa chakula kama kimeisha.',
    'Accepted by the kitchen': 'Imepokelewa na jikoni', 'Waiter is collecting': 'Mhudumu anakuja kuchukua',
    // manager
    'Today': 'Leo', 'Sales today': 'Mauzo ya leo', 'Orders': 'Oda', 'Ready in': 'Tayari ndani ya', 'average kitchen time': 'wastani wa jikoni',
    'Unpaid': 'Hazijalipwa', 'Tables': 'Meza', 'live': 'sasa hivi', 'Right now': 'Sasa hivi', 'Best sellers': 'Zinazouzwa zaidi',
    'Money by method': 'Pesa kwa njia ya malipo', 'Free': 'Wazi', 'Paid': 'Imelipwa', 'Bill open': 'Bili wazi', 'Open over 45 min': 'Wazi zaidi ya dak 45',
    'Kitchen busy?': 'Jikoni kuna kazi nyingi?', 'Normal': 'Kawaida', 'Quiet right now': 'Kimya kwa sasa', 'Waiter checking': 'Mhudumu anahakiki',
    'Paid orders · sample day': 'Oda zilizolipwa · siku ya mfano', 'Switch off anything that runs out. Guests see it at once.': 'Zima chochote kinachoisha. Wageni wanaona papo hapo.'
  };
  // Phrases inside longer text (applied in order).
  const PHRASE = [
    [/Your waiter comes to check the order with you\. Nothing is charged before that\./g, 'Mhudumu wako atakuja kuhakiki oda nawe. Hakuna malipo kabla ya hapo.'],
    [/Send to waiter/g, 'Tuma kwa mhudumu'],
    [/Your waiter checked your order\. Confirm on your phone\./g, 'Mhudumu amehakiki oda yako. Thibitisha kwenye simu yako.'],
    [/Demo · no real money/g, 'Mfano · hakuna pesa halisi'],
    [/Go to (Table|Meza) (\d+) and check the order with ([^.]+)\./g, 'Nenda Meza $2 ukahakiki oda na $3.'],
    [/The kitchen starts only after you accept\./g, 'Jikoni wataanza baada ya wewe kukubali.'],
    [/The guest pays when they finish\./g, 'Mgeni atalipa akimaliza.'],
    [/Collect cash at the table\./g, 'Pokea pesa taslimu mezani.'],
    [/Bring the card machine\./g, 'Leta mashine ya kadi.'],
    [/The guest approves (.+?) on their phone after you accept\./g, 'Mgeni ataidhinisha $1 kwenye simu yake baada ya wewe kuhakiki.'],
    [/Why can't you take it\? The guest is told and is not charged\./g, 'Kwa nini huwezi kuipokea? Mgeni ataambiwa na hatatozwa.'],
    [/Waiter is checking with (.+?) · don't start yet/g, 'Mhudumu anahakiki na $1 · usianze bado'],
    [/Accepted by (.+)/g, 'Imekubaliwa na $1'],
    [/Changed by (.+)/g, 'Imebadilishwa na $1'],
    [/^Edit (Table|Meza) (\d+)/g, 'Badilisha Meza $2'],
    [/(.+) updated your order/g, '$1 amebadilisha oda yako'],
    [/was (\d+)×/g, 'ilikuwa $1×'],
    [/Collect (TSh [\d,]+) more/g, 'Pokea $1 zaidi'],
    [/Give back (TSh [\d,]+)/g, 'Rudisha $1'],
    [/Collected (TSh [\d,]+)/g, 'Nimepokea $1'],
    [/Gave back (TSh [\d,]+)/g, 'Nimerudisha $1'],
    [/Out of stock · waiter is changing it/g, 'Imeisha · mhudumu anabadilisha'],
    [/Finished today · not charged/g, 'Imeisha leo · hujatozwa'],
    [/the kitchen sees every change/g, 'jikoni wanaona kila badiliko'],
    [/not sent to the kitchen yet/g, 'bado haijatumwa jikoni'],
    [/Target (\d+) min/g, 'Lengo dak $1'],
    [/(\S+) is collecting/g, '$1 anaichukua'],
    [/(\S+) is bringing it/g, '$1 anaileta'],
    [/(\S+) will bring it/g, '$1 ataileta'],
    [/(.+) accepted your order/g, '$1 amehakiki oda yako'],
    [/(.+) could not take it/g, '$1 hakuweza kuipokea'],
    [/The kitchen could not make your order/g, 'Jikoni hawakuweza kupika oda yako'],
    [/your (TSh [\d,]+) is being returned/g, '$1 yako inarudishwa'],
    [/your money was returned/g, 'pesa yako imerudishwa'],
    [/Kitchen cancelled this order: (.+?)\. Tell (.+)\./g, 'Jikoni wameghairi oda hii: $1. Mwambie $2.'],
    [/Why can't the kitchen make it\? The waiter tells the guest\. Nothing more is charged\./g, 'Kwa nini jikoni hawawezi kuipika? Mhudumu atamwambia mgeni. Hakuna malipo zaidi.'],
    [/To give back (TSh [\d,]+)/g, 'Ya kurudisha $1'],
    [/(\d+) today/g, '$1 leo'],
    [/Dish not available today/g, 'Chakula hakipatikani leo'],
    [/Ingredients finished/g, 'Viungo vimeisha'],
    [/Kitchen is closing/g, 'Jikoni inafungwa'],
    [/you were not charged/g, 'hujatozwa'],
    [/Wave to (.+) if you need anything/g, 'Mpungie $1 ukihitaji chochote'],
    [/Pay cash to (.+)/g, 'Lipa pesa taslimu kwa $1'],
    [/(.+) brings the card machine/g, '$1 analeta mashine ya kadi'],
    [/^Approve (.+)/g, 'Idhinisha $1'],
    [/^(\S+) accepted$/g, '$1 amehakiki'],
    [/^Paid · /g, 'Imelipwa · '],
    [/Average bill/g, 'Wastani wa bili'],
    [/(\d+) bills? open/g, 'Bili $1 wazi'],
    [/(\d+) in progress/g, '$1 zinaendelea'],
    [/(\d+) sold/g, '$1 zimeuzwa'],
    [/Making · /g, 'Inapikwa · '],
    [/\bTable (\d+)/g, 'Meza $1'],
    [/^(\d+) min$/g, 'dak $1'],
    [/^(\d+) min left$/g, 'dak $1 zimebaki'], [/^(\d+) min over$/g, 'dak $1 zimezidi'], [/^Ready (\d+) min$/g, 'Tayari dak $1'],
    [/^(\d+) h (\d{2}) left$/g, 'saa $1 $2 zimebaki'], [/^(\d+) h (\d{2}) over$/g, 'saa $1 $2 zimezidi'], [/^Ready (\d+) h (\d{2})$/g, 'Tayari saa $1 $2'], [/^Target (\d+) h (\d{2})$/g, 'Lengo saa $1 $2'], [/^(\d+) h (\d{2})$/g, 'saa $1 $2'],
    [/Concept · /g, 'Mfano · '],
    [/pretend café/g, 'mgahawa wa mfano'],
    [/sample numbers/g, 'namba za mfano'],
    [/no real money/g, 'hakuna pesa halisi']
  ];
  const ATTR = { 'So your waiter can find you': 'Ili mhudumu akupate', 'Note: allergy, remove, add': 'Maelezo: mzio, ondoa, ongeza', 'For example: nut allergy, no syrup, extra cream': 'Mfano: mzio wa karanga, bila sharubati, krimu zaidi' };

  const tr = en => {
    const t = en.trim();
    if (!t) return en;
    if (EXACT[t]) return en.replace(t, EXACT[t]);
    let out = en;
    for (const [re, to] of PHRASE) out = out.replace(re, to);
    return out;
  };
  const seen = new WeakMap(); // text node -> {en, out}
  let busy = false;
  function apply(root) {
    if (busy || !root) return; busy = true;
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: n => n.parentElement && !n.parentElement.closest('script,style,[data-notr]') ? 1 : 2
    });
    for (let n; (n = w.nextNode());) {
      let rec = seen.get(n);
      if (!rec || n.nodeValue !== rec.out) rec = { en: n.nodeValue };
      rec.out = lang === 'sw' ? tr(rec.en) : rec.en;
      if (n.nodeValue !== rec.out) n.nodeValue = rec.out;
      seen.set(n, rec);
    }
    root.querySelectorAll && root.querySelectorAll('[placeholder]').forEach(el => {
      if (!el.dataset.ph) el.dataset.ph = el.placeholder;
      const v = lang === 'sw' ? (ATTR[el.dataset.ph] || el.dataset.ph) : el.dataset.ph;
      if (el.placeholder !== v) el.placeholder = v;
    });
    if (document.documentElement.lang !== lang) document.documentElement.lang = lang;
    document.querySelectorAll('[data-lang-btn]').forEach(b => { const t = lang === 'sw' ? 'English' : 'Kiswahili'; if (b.textContent !== t) b.textContent = t; });
    busy = false;
  }
  let queued = false;
  const schedule = () => { if (!queued) { queued = true; queueMicrotask(() => { queued = false; apply(document.body); }); } };
  function set(l) { lang = l; try { localStorage.setItem(KEY, l); } catch {} apply(document.body); }
  window.FrayLang = { get: () => lang, set, toggle: () => set(lang === 'sw' ? 'en' : 'sw') };
  addEventListener('storage', e => { if (e.key === KEY) { lang = get(); apply(document.body); } });

  function start() {
    // Staff screens: add the language switch to the header.
    const top = document.querySelector('.sh-top');
    if (top && !top.querySelector('[data-lang-btn]')) {
      const b = document.createElement('button');
      b.className = 'chip lang'; b.setAttribute('data-lang-btn', ''); b.setAttribute('data-notr', '');
      b.innerHTML = 'Kiswahili';
      b.onclick = () => window.FrayLang.toggle();
      top.appendChild(b);
    }
    new MutationObserver(schedule).observe(document.body, { childList: true, subtree: true, characterData: true });
    apply(document.body);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
