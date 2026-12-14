// The closer job. /careers/closer is where the hiring ad sends people: the application (Typeform "WorkBuddy: Closer
// application") right in the hero, then the video, the job and the pay. Its "applied" ending sends them on to
// /careers/closer/thanks.
// Both pages are hiring pages: the hiring pixel, never the customer one, and no Google Ads or RB2B (see layout.mjs).
import { I } from '../parts/icons.mjs';
const TYPEFORM_ID = 'CwzcVVPh';
// The recruiting video, as an embed URL (Wistia, YouTube or Loom). Empty hides the video and its button.
const VSL = 'https://fast.wistia.net/embed/iframe/6i6kcm801u?seo=false&videoFoam=false';
// The "WorkBuddy Closer Hiring" Meta pixel: both closer pages load it, and the closer ads optimize on its SubmitApplication.
const PIXEL = '1709881870921230';
const BASE = 3000;   // $3,000; cut to $2,000 on Dec 13 2026 and back to $3,000 on Dec 14 (fewer strong applicants at $2,000)
// Commission per client closed in a month, paid on each new client's first payment (Caleb, Dec 11).
const TIERS = [{ from: 1, to: 85, pay: 50 }, { from: 86, to: 100, pay: 65 }, { from: 101, to: 120, pay: 80 }, { from: 121, to: Infinity, pay: 100 }];
const commission = (n) => TIERS.reduce((sum, t) => sum + Math.max(0, Math.min(n, t.to) - t.from + 1) * t.pay, 0);
const usd = (n) => '$' + n.toLocaleString('en-US');
const EMAIL = 'caleb@getworkbuddy.com';

export const CLOSER = { slug: 'closer', title: 'Closer', team: 'Sales', where: 'Remote · US Eastern hours', type: 'Full-time' };
const PATH = '/careers/' + CLOSER.slug;

const DO = [
  'Take booked calls with local business owners: roofers, plumbers, cleaners and shops who asked to talk to us',
  'Run our script: learn their business, show them where they stand on Google, and help them decide',
  'Close on the call when it’s right, and follow up fast when they need a day',
  'Listen back to your calls with Caleb and keep sharpening the script',
];
const NEED = ['Fluent English with an American accent', 'Full-time on US Eastern hours, when owners book their calls'];
const NICE = ['You’ve closed on the phone before, ideally booked calls from ads', 'You’ve sold to small business owners'];
const FOR = ['You like being on the phone all day', 'You can make a script sound like you', 'You follow up until you get a yes or a no', 'You want pay that grows with what you close'];
const NOT = ['You’d rather email than talk', 'You can’t be on Eastern hours', 'You see following up as nagging', 'You want a big team around you on day one'];
const STEPS = [
  ['Apply and record a 60-second video', 'About 4 minutes. The video matters most: talk to us the way you’d open a call with an owner.'],
  ['Follow up', `Email ${EMAIL} until you hear back. Following up is the job, so this is the test.`],
  ['Skills call, 30 minutes', 'We send you the script first. Then you role-play a real call: Caleb plays the owner, you sell.'],
  ['Culture call with Caleb', 'How we work, what you want, and whether we fit each other.'],
  ['Offer and a week of training', 'A written offer, then a week on our calls and recordings before you take your own.'],
];
// A full day, from our numbers (Nov–Dec 2026): about 7 in 10 booked owners show up, and Caleb closes about 4 in 10 of
// the calls that show up with the script. 3 a day over ~21 working days is 60+ a month.
const DAY = [
  ['10', 'calls on your calendar', 'A full day of owners who booked from our ads. You never dial anyone cold.'],
  ['7', 'show up', 'About 7 in 10 owners who book make the call.'],
  ['3', 'say yes', 'With the script, Caleb closes about 4 in 10 of the calls that show up.'],
  ['60+', 'a month', '3 a day over about 21 working days.'],
];
const FAQ = [
  ['Is 60 clients a month realistic?', 'Yes. It’s about 3 yeses a day: around 10 booked calls, 7 show up, and you close 3 with the script. Caleb closes up to 11 a week on these calls while running the company.'],
  ['Do I have to find my own leads?', 'No. Owners book calls from our ads. Everyone on your calendar asked to talk to us.'],
  ['What would I sell?', 'WorkBuddy. We get local businesses found on Google Search, Google Maps and AI search. One plan: $297 a month, no contract and no setup fee.'],
  ['When is commission paid?', `On each new client’s first payment. Your rate climbs with the number of clients you close in the month, on top of the ${usd(BASE)} base.`],
  ['Can I work from outside the US?', 'Yes. The only must-haves are fluent English with an American accent and working US Eastern hours.'],
  ['Do I need sales experience?', 'It helps, but it isn’t required. Your video and the role-play decide.'],
];

const closer = (() => {
  const M = 'closer';
  const ex = 60;
  // The hero is the client apply page's (apps/vsl/apply.html in workbuddy-api): a callout, the headline, then the
  // application itself, so someone from the ad can start applying without scrolling.
  const body = `<section class="ph sec--paper ap-hero"><div class="wrap">
    <p class="ap-callout" data-r><span class="ic">${I.phone}</span>Now hiring our first closer · Fully remote</p>
    <h1 class="d1" data-r style="--d:60">Close owners <span class="ac">who booked the call.</span></h1>
    <p class="ap-sub" data-r style="--d:120">${usd(BASE)} a month base, plus $50 to $100 for every client you close. Warm calls from our ads, on US Eastern hours.</p>
    <div class="tf-box ap-card" id="apply" data-r style="--d:180"><div id="tf-embed"></div><div class="tf-wait" id="tf-wait">Loading the application…</div>
      <div class="tf-fallback" id="tf-fallback" hidden><p class="lede">The application didn’t load here.</p><a class="btn btn--ink btn--lg" id="tf-link" href="https://form.typeform.com/to/${TYPEFORM_ID}">Open the application ${I.arrow}</a></div>
      <noscript><div class="tf-fallback"><a class="btn btn--ink btn--lg" href="https://form.typeform.com/to/${TYPEFORM_ID}">Open the application</a></div></noscript>
    </div>
    <div class="ap-proof" data-r style="--d:240"><span>${I.clock}About 4 minutes</span><i></i><span>${I.check}The video at the end matters most</span><i></i><span>${I.mail}Then email Caleb until you hear back</span></div>
  </div></section>
  ${VSL ? `<section class="sec sec--tight" id="video"><div class="wrap">
    <div class="head center"><span class="eyebrow" data-r>Watch first</span><h2 class="d2" data-r>The job, <span class="ac">from Caleb.</span></h2></div>
    <div class="vsl-frame" data-r><iframe src="${VSL}" title="The closer job at WorkBuddy" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen loading="lazy"></iframe></div>
  </div></section>` : ''}
  <section class="sec"><div class="wrap job">
    <div>
      <h2>About the role</h2><p class="lede">Caleb runs our sales calls today, and there are more owners booking than one person can take. You’ll take them over, with his script, his recordings and his help. Every call is someone who asked to talk.</p>
      <h2>What you’ll do</h2><ul class="ticks">${DO.map((x) => `<li>${x}</li>`).join('')}</ul>
      <h2>What you need</h2><ul class="ticks">${NEED.map((x) => `<li>${x}</li>`).join('')}</ul>
      <h2>Nice to have</h2><ul class="ticks">${NICE.map((x) => `<li>${x}</li>`).join('')}</ul>
    </div>
    <aside class="glance"><h3>At a glance</h3><dl>
      <div><dt>Team</dt><dd>${CLOSER.team}</dd></div><div><dt>Location</dt><dd>${CLOSER.where}</dd></div><div><dt>Type</dt><dd>${CLOSER.type}</dd></div><div><dt>Base</dt><dd>${usd(BASE)} a month</dd></div><div><dt>Commission</dt><dd>$50 to $100 per client</dd></div>
    </dl><a class="btn btn--ink" style="width:100%;margin-top:18px" href="#apply">Apply ${I.arrow}</a></aside>
  </div></section>

  <section class="sec night" id="pay"><div class="wrap">
    <div class="head center"><span class="eyebrow" data-r>The pay</span><h2 class="d2" data-r>${usd(BASE)} a month. <span class="ac">Plus every client you close.</span></h2><p class="lede" data-r>Commission is paid on each new client’s first payment, and the rate climbs the more clients you close in a month.</p></div>
    <div class="glass4" data-r>${TIERS.map((t) => `<div><b>$${t.pay}</b><span>each for clients ${t.to === Infinity ? `${t.from} and up` : `${t.from} to ${t.to}`} in a month</span></div>`).join('')}</div>
    <div class="calc" data-r>
      <div><label for="calc-n">Clients you close in a month: <b id="calc-v">${ex}</b></label><input type="range" id="calc-n" min="0" max="150" step="5" value="${ex}"></div>
      <output for="calc-n"><b id="calc-out">${usd(BASE + commission(ex))}</b><span>that month, base plus commission</span></output>
    </div>
  </div></section>

  <section class="sec" id="day"><div class="wrap">
    <div class="head center"><span class="eyebrow" data-r>What ${ex} a month looks like</span><h2 class="d2" data-r>Three yeses a day. <span class="ac">From owners who asked to talk.</span></h2><p class="lede" data-r>${ex} sounds like a lot until you break it down. Our ads fill your calendar, so a normal day is just taking the calls in front of you.</p></div>
    <div class="day4" data-r>${DAY.map(([n, h, p]) => `<div><b>${n}</b><h3>${h}</h3><p>${p}</p></div>`).join('')}</div>
    <p class="day-note" data-r>Caleb closes <b>up to 11 a week</b> on these calls while running the whole company. Full-time on the same calls, about 15 a week is a normal week. Your first month will be lower while you learn the script, and the ${usd(BASE)} base is there for that.</p>
  </div></section>

  <section class="sec sec--paper"><div class="wrap">
    <div class="head center"><span class="eyebrow" data-r>Be honest with yourself</span><h2 class="d2" data-r>Is this <span class="ac">for you?</span></h2></div>
    <div class="grid g2">
      <div class="card" data-r><span class="ic">${I.check}</span><h3>It is if</h3><ul class="ticks">${FOR.map((x) => `<li>${x}</li>`).join('')}</ul></div>
      <div class="card" data-r style="--d:100"><span class="ic">${I.shield}</span><h3>It isn’t if</h3><ul class="ticks">${NOT.map((x) => `<li>${x}</li>`).join('')}</ul></div>
    </div>
  </div></section>

  <section class="sec"><div class="wrap">
    <div class="head center"><span class="eyebrow" data-r>Why WorkBuddy</span><h2 class="d2" data-r>Something owners need, <span class="ac">sold to people who asked.</span></h2></div>
    <div class="vals" data-r>
      <div><div class="top"><span class="ic">${I.phone}</span><span class="num">01</span></div><h3>Warm calls.</h3><p>Every owner on your calendar booked the call themselves from our ads. You never dial a stranger.</p></div>
      <div><div class="top"><span class="ic">${I.pin}</span><span class="num">02</span></div><h3>An easy yes.</h3><p>We get local businesses found on Google and AI search. One plan, $297 a month, no contract and no setup fee. We’ve worked with 1,644 businesses in 49 states.</p></div>
      <div><div class="top"><span class="ic">${I.people}</span><span class="num">03</span></div><h3>Our first closer.</h3><p>You’d be the first person on sales besides Caleb, working with him every day.</p></div>
    </div>
  </div></section>

  <section class="sec sec--paper"><div class="wrap">
    <div class="head center"><span class="eyebrow" data-r>How hiring works</span><h2 class="d2" data-r>From application <span class="ac">to offer.</span></h2></div>
    <div class="unfold">${STEPS.map(([h, p], i) => `<div data-r style="--d:${i * 60}"><b>0${i + 1}</b><div><h3 style="font-size:21px;letter-spacing:-0.03em;margin-bottom:8px">${h}</h3><p>${p}</p></div></div>`).join('')}</div>
  </div></section>

  <section class="sec"><div class="wrap faq2">
    <div><span class="eyebrow" data-r>Questions</span><h2 class="d2" data-r>Before <span class="ac">you apply.</span></h2><p class="lede" data-r>Anything else, email Caleb.</p><div class="btns" data-r><a class="btn btn--ink" href="#apply">Apply now ${I.arrow}</a></div></div>
    <div class="faq">${FAQ.map(([q, a]) => `<details><summary>${q}</summary><div class="a"><p>${a}</p></div></details>`).join('')}</div>
  </div></section>
<script>
(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var params = new URLSearchParams(location.search);
  var ph = function (e, p) { try { window.WB_LIVE && window.posthog && window.posthog.capture && window.posthog.capture(e, p || {}); } catch (err) { /* ignore */ } };

  // The pay calculator: base plus each month's commission tiers.
  var TIERS = ${JSON.stringify(TIERS.map((t) => [t.from, t.to === Infinity ? 1e9 : t.to, t.pay]))};
  var n = $("calc-n");
  if (n) n.addEventListener("input", function () {
    var v = +n.value, c = 0;
    TIERS.forEach(function (t) { c += Math.max(0, Math.min(v, t[1]) - t[0] + 1) * t[2]; });
    $("calc-v").textContent = v;
    $("calc-out").textContent = "$" + (${BASE} + c).toLocaleString("en-US");
  });

  // The application. The ad's tags ride into the form's hidden fields, so each application says which ad it came from;
  // fbc, fbp and ua let a server-side copy of the application event match the ad click later.
  var TF_PARAMS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "fbclid"];
  var cookie = function (k) { var m = document.cookie.match(new RegExp("(?:^|; )" + k + "=([^;]*)")); return m ? decodeURIComponent(m[1]) : ""; };
  function matchHidden() {
    var out = { ua: navigator.userAgent.slice(0, 400) };
    var fbclid = params.get("fbclid");
    var fbc = cookie("_fbc") || (fbclid ? "fb.1." + Date.now() + "." + fbclid : "");
    var fbp = cookie("_fbp");
    if (fbc) out.fbc = fbc;
    if (fbp) out.fbp = fbp;
    return out;
  }
  // An application counts once they reach the video question: a "No" on English, hours or pay ends the form before it.
  var reachedVideo = false;
  function fallback() {
    var tags = new URLSearchParams();
    TF_PARAMS.forEach(function (k) { if (params.get(k)) tags.set(k, params.get(k)); });
    if (tags.toString()) $("tf-link").href += "#" + tags.toString();
    $("tf-embed").hidden = true;
    $("tf-wait").hidden = true;
    $("tf-fallback").hidden = false;
  }
  var css = document.createElement("link");
  css.rel = "stylesheet";
  css.href = "https://embed.typeform.com/next/css/widget.css";
  document.head.appendChild(css);
  var s = document.createElement("script");
  s.src = "https://embed.typeform.com/next/embed.js";
  s.async = true;
  s.onload = function () {
    if (!window.tf || !window.tf.createWidget) { fallback(); return; }
    window.tf.createWidget("${TYPEFORM_ID}", {
      container: $("tf-embed"),
      // In the frame on phones too, instead of a full-screen takeover on the first tap.
      inlineOnMobile: true,
      transitiveSearchParams: TF_PARAMS,
      hidden: matchHidden(),
      // The "applied" ending redirects to the thank-you page; this makes it take the whole page, not the frame.
      redirectTarget: "_parent",
      iframeProps: { title: "Closer application" },
      onReady: function () { $("tf-wait").hidden = true; },
      onStarted: function () { ph("hiring_form_started"); },
      onQuestionChanged: function (e) {
        ph("hiring_form_step", { ref: e && e.ref });
        if (e && (e.ref === "video" || e.ref === "followup")) reachedVideo = true;
      },
      onSubmit: function (e) {
        ph("hiring_form_submitted", { applied: reachedVideo });
        // The thank-you page sends the application to the hiring pixel once, with this response's id.
        try {
          if (reachedVideo) sessionStorage.setItem("wb_closer_applied", "1");
          var rid = e && (e.responseId || e.response_id);
          if (rid) sessionStorage.setItem("wb_closer_rid", rid);
        } catch (err) { /* storage off */ }
      }
    });
    setTimeout(function () { $("tf-wait").hidden = true; }, 4000);
  };
  s.onerror = fallback;
  document.head.appendChild(s);
})();
</script>`;
  return { path: PATH, kind: 'job', medium: M, funnel: 'hiring_closer', hiring: true, pixel: PIXEL, cta: { href: '#apply', label: 'Apply now' },
    title: `${CLOSER.title} (remote, ${usd(BASE)} base + commission) | WorkBuddy careers`, ogTitle: `We’re hiring a closer: remote, ${usd(BASE)} a month base + commission`,
    desc: `Close local business owners who booked a call from our ads. Fully remote on US Eastern hours, ${usd(BASE)} a month base plus $50 to $100 for every client you close.`, body,
    schema: { '@context': 'https://schema.org', '@type': 'JobPosting', title: CLOSER.title, description: `Close local business owners who booked a call from our ads. Fully remote on US Eastern hours. ${usd(BASE)} a month base plus $50 to $100 for every client you close, paid on each new client’s first payment.`, employmentType: 'FULL_TIME', jobLocationType: 'TELECOMMUTE', hiringOrganization: { '@type': 'Organization', name: 'WorkBuddy', sameAs: 'https://getworkbuddy.com/' }, datePosted: '2026-12-11', baseSalary: { '@type': 'MonetaryAmount', currency: 'USD', value: { '@type': 'QuantitativeValue', value: BASE, unitText: 'MONTH' } } } };
})();

const thanks = (() => {
  const M = 'closer_thanks';
  const body = `<section class="ph sec--paper center"><div class="wrap"><div class="head">
    <span class="eyebrow" data-r>Application received</span>
    <h1 class="d1" data-r>Thanks for applying. <span class="ac">Now follow up.</span></h1>
    <p class="lede" data-r>We watch every video. The closers we hire are the ones who follow up, so email Caleb today, and keep at it until you hear back.</p>
    <div class="btns center" data-r><a class="btn btn--ink btn--lg" href="mailto:${EMAIL}?subject=Closer%20application" data-ev="hiring_followup_clicked">Email Caleb ${I.mail}</a></div>
    <p class="fine" data-r>${EMAIL}</p>
  </div></div></section>

  <section class="sec"><div class="wrap">
    <div class="head center"><span class="eyebrow" data-r>What happens next</span><h2 class="d2" data-r>Two calls <span class="ac">to an offer.</span></h2></div>
    <div class="unfold">${STEPS.slice(1).map(([h, p], i) => `<div data-r style="--d:${i * 60}"><b>0${i + 1}</b><div><h3 style="font-size:21px;letter-spacing:-0.03em;margin-bottom:8px">${h}</h3><p>${p}</p></div></div>`).join('')}</div>
  </div></section>

  <section class="sec sec--paper"><div class="wrap">
    <div class="head center"><span class="eyebrow" data-r>While you wait</span><h2 class="d2" data-r>Learn what <span class="ac">you’d sell.</span></h2><p class="lede" data-r>The role-play goes better when you know the product. Start here.</p></div>
    <div class="grid g3">
      <a class="card" href="/pricing" data-r><span class="ic">${I.calendar}</span><h3>The offer</h3><p>One plan, $297 a month. No contract, no setup fee. What’s in it and what owners ask.</p><span class="link">See pricing ${I.arrow}</span></a>
      <a class="card" href="/google-maps" data-r style="--d:100"><span class="ic">${I.pin}</span><h3>What we do</h3><p>How we get an owner found on Google Maps, Google Search and AI search.</p><span class="link">See the work ${I.arrow}</span></a>
      <a class="card" href="/customers" data-r style="--d:200"><span class="ic">${I.people}</span><h3>Who we help</h3><p>Real owners, real numbers. The stories you’ll tell on your calls.</p><span class="link">Read the stories ${I.arrow}</span></a>
    </div>
  </div></section>
<script>
// Counts the application once on the closer pixel: only when the form sent them here (its "applied" ending), never on a
// reload or a direct visit. The event id matches the Typeform response, so a server copy would be counted once too.
document.addEventListener("DOMContentLoaded", function () {
  var ok = false, rid = "";
  try {
    ok = sessionStorage.getItem("wb_closer_applied") === "1";
    rid = sessionStorage.getItem("wb_closer_rid") || "";
    sessionStorage.removeItem("wb_closer_applied");
    sessionStorage.removeItem("wb_closer_rid");
  } catch (e) { /* storage off */ }
  if (!ok && /(^|\\.)typeform\\.com$/.test((document.referrer.match(/^https?:\\/\\/([^/]+)/) || [])[1] || "")) ok = true;
  if (!ok || !window.WB_LIVE) return;
  try { window.posthog && window.posthog.capture("hiring_closer_applied"); } catch (e) { /* ignore */ }
  try { window.fbq && window.fbq("track", "SubmitApplication", { content_name: "Closer" }, rid ? { eventID: "closer-" + rid } : {}); } catch (e) { /* ignore */ }
});
</script>`;
  return { path: PATH + '/thanks', kind: 'job_thanks', medium: M, funnel: 'hiring_closer', hiring: true, pixel: PIXEL, noindex: true, cta: { href: '/careers', label: 'Open roles' },
    title: 'Application received | WorkBuddy careers', desc: 'Thanks for applying to be a closer at WorkBuddy. Here’s what happens next.', body };
})();

export default [closer, thanks];
