// Toy auction for /writing/ads-for-muse/. Invented brands and numbers.
document.addEventListener('DOMContentLoaded', () => {
  const $ = id => document.getElementById(id);
  const pick = { usd: 118, days: 2 };
  const ads = [
    { name: 'SoleMates', usd: 104, days: 2, bid: 9, keep: 0.06, quality: 0.2 },
    { name: 'ToeFu', usd: 139, days: 1, bid: 14, keep: 0.04, quality: 0.1 },
    { name: 'MegaShoe', usd: 119, days: 3, bid: 22, keep: 0.015, quality: -0.05 },
  ];
  const money = n => '$' + n.toFixed(2);
  const arrives = d => ['', 'Wednesday', 'Thursday', 'Friday'][d];
  function run() {
    ads[2].bid = +$('t-bid').value;
    const max = +$('t-max').value, floor = +$('t-att').value / 100;
    $('o-bid').textContent = '$' + ads[2].bid;
    $('o-max').textContent = '$' + max;
    $('o-att').textContent = floor.toFixed(2);
    const rows = ads.map(a => {
      const score = a.bid * a.keep + a.quality;
      let why = '';
      if (a.usd > max) why = 'Out: over your maximum price';
      else if (a.usd >= pick.usd && a.days >= pick.days) why = 'Out: beats the pick on nothing';
      else if (score < floor) why = 'Out: not worth your attention';
      return { ...a, score, why };
    });
    const live = rows.filter(r => !r.why).sort((a, b) => b.score - a.score);
    const win = live[0];
    $('t-rows').innerHTML = rows.map(r => `<div class="bidrow ${r.why ? 'out' : ''}"><b>${r.name}, $${r.usd}, ${arrives(r.days)}</b><span class="s">${r.score.toFixed(2)}</span>
      <div class="track"><i style="width:${Math.min(100, Math.max(0, r.score / 1.6 * 100))}%"></i><u style="left:${floor / 1.6 * 100}%"></u></div>
      <small>$${r.bid} bid × ${+(r.keep * 100).toFixed(1)}% keep ${r.quality < 0 ? '−' : '+'} ${Math.abs(r.quality).toFixed(2)} quality. ${r.why || (r === win ? 'Wins' : 'Eligible, but outscored')}</small></div>`).join('');
    if (!win) {
      $('t-res').innerHTML = 'No ad. Muse’s pick stands alone.<span>That is a successful result, not an empty slot.</span>';
      return;
    }
    const toBeat = Math.max(floor, live[1] ? live[1].score : 0);
    const price = Math.max(0, (toBeat - win.quality) / win.keep);
    $('t-res').innerHTML = `${win.name} gets the challenger slot.<span>It pays ${money(price)} if you keep the shoes, against a bid of ${money(win.bid)}. If you return them, it pays nothing.</span>`;
  }
  ['t-bid', 't-max', 't-att'].forEach(id => $(id).addEventListener('input', run));
  run();
});
