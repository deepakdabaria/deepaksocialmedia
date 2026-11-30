if ('IntersectionObserver' in window) {
  const cardObserver = new IntersectionObserver((entries, observer) => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      target.classList.add('reveal');
      observer.unobserve(target);
    }
  });
  document.querySelectorAll('.metrics article').forEach(card => cardObserver.observe(card));

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!reducedMotion.matches) {
    const headingObserver = new IntersectionObserver((entries, observer) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        if (!reducedMotion.matches) revealHeading(target);
        target.classList.remove('scroll-heading-pending');
      }
    }, { rootMargin: '0px 0px -5% 0px' });

    document.querySelectorAll('.hero h1, main h2, .about h3, .brandblock > h3').forEach(heading => {
      heading.classList.add('scroll-heading-pending');
      headingObserver.observe(heading);
    });
  }
}

function revealHeading(heading) {
  // Keep spaces, line breaks and styled text in their original positions.
  const walker = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT);
  const textNodes = [];
  while (walker.nextNode()) textNodes.push(walker.currentNode);

  const words = [];
  for (const node of textNodes) {
    const fragment = document.createDocumentFragment();
    for (const part of node.data.split(/(\s+)/).filter(Boolean)) {
      if (/^\s+$/.test(part)) {
        fragment.append(part);
        continue;
      }
      const word = document.createElement('span');
      word.className = 'scroll-heading-word';
      word.textContent = part;
      const previousWord = words[words.length - 1];
      // An accent in its own element can be part of the preceding word.
      const delay = part === '.' && previousWord
        ? previousWord.style.getPropertyValue('--word-delay')
        : `${words.length * 75}ms`;
      word.style.setProperty('--word-delay', delay);
      words.push(word);
      fragment.append(word);
    }
    node.replaceWith(fragment);
  }

  words[words.length - 1]?.addEventListener('animationend', () => {
    for (const word of words) word.replaceWith(word.textContent);
    heading.normalize();
  }, { once: true });
}
const collaborationData = [
  {brand:'Concept Kart', type:'yt', id:'xiMh8wPCT8U', start:'974', format:'horizontal', title:'Creator collaboration', url:'https://www.youtube.com/watch?v=xiMh8wPCT8U&t=974s'},
  {brand:'Concept Kart', type:'yt', id:'tXMzXrovoLM', start:'0', format:'horizontal', title:'Creator collaboration', url:'https://www.youtube.com/watch?v=tXMzXrovoLM'},
  {brand:'Concept Kart', type:'yt', id:'tl3Uwun6hc8', start:'0', format:'horizontal', title:'Creator collaboration', url:'https://www.youtube.com/watch?v=tl3Uwun6hc8'},
  {brand:'Concept Kart', type:'yt', id:'FT2xHlSGjfM', start:'0', format:'vertical', title:'Creator Short', url:'https://www.youtube.com/shorts/FT2xHlSGjfM'},
  {brand:'Concept Kart', type:'yt', id:'dbZ1zAN6wOc', start:'0', format:'vertical', title:'Creator Short', url:'https://www.youtube.com/shorts/dbZ1zAN6wOc'},
  {brand:'Audiocular', type:'yt', id:'0pu_n5Rx7_g', start:'0', format:'horizontal', title:'Creator collaboration', url:'https://www.youtube.com/watch?v=0pu_n5Rx7_g'},
  {brand:'Audiocular', type:'yt', id:'3URLYiV5hUY', start:'0', format:'horizontal', title:'Creator collaboration', url:'https://www.youtube.com/watch?v=3URLYiV5hUY'},
  {brand:'Audiocular', type:'yt', id:'xq-sul9GLek', start:'0', format:'horizontal', title:'Creator collaboration', url:'https://www.youtube.com/watch?v=xq-sul9GLek'},
  {brand:'Audiocular', type:'yt', id:'GETLjiLMQLk', start:'0', format:'vertical', title:'Creator Short', url:'https://www.youtube.com/shorts/GETLjiLMQLk'},
  {brand:'Audiocular', type:'yt', id:'xdTIr7R-s0Q', start:'0', format:'vertical', title:'Creator Short', url:'https://www.youtube.com/shorts/xdTIr7R-s0Q'}
];

function collaborationCard(item) {
  const thumbnail = `<img loading="lazy" src="https://i.ytimg.com/vi/${item.id}/hqdefault.jpg" alt="">`;
  return `<article class="video ${item.format}"><div class="screen"><button class="poster" data-id="${item.id}" data-type="${item.type}" data-start="${item.start}" aria-label="Play ${item.brand} ${item.title}"><span class="covertext"><small>${item.brand}</small><b>${item.title}</b><em>${item.format === 'horizontal' ? 'LONG FORM' : item.type === 'ig' ? 'REEL' : 'SHORT'}</em></span>${thumbnail}<span class="play">▶</span></button></div><div class="videocaption"><b>${item.title}</b><a href="${item.url}" target="_blank" rel="noopener">Original ↗</a></div></article>`;
}

const creatorProfiles = [
  { name: 'Trakin Tech', handle: '@TrakinTech', image: 'images/creator-trakin-tech.jpg', fallback: 'TT' },
  { name: 'Rohit Raj Gupta', handle: '@RohitRajGupta', image: 'images/creator-rohit-raj-gupta.jpg', fallback: 'RRG' },
  { name: 'Purecast 9', handle: '@Purecast9', image: 'images/creator-purecast-9.jpg', fallback: 'P9' },
  { name: 'TechWiser', handle: '@techwiser', image: 'images/creator-techwiser.jpg', fallback: 'TW' },
  { name: "Venom's Tech", handle: '@VenomsTech', image: 'images/creator-venoms-tech.jpg', fallback: 'VT' },
  { name: 'indianhitech', handle: '@indianhitech', image: 'images/creator-indianhitech.jpg', fallback: 'IH' },
  { name: "Paul's POV", handle: '@PaulsPOV', image: 'images/creator-pauls-pov.jpg', fallback: 'PP' },
  { name: 'Beebom', handle: '@beebomco', image: 'images/creator-beebom.jpg', fallback: 'BB' },
  { name: 'Jignesh Chhatpar', handle: '@jigneshchhatpar', image: 'images/creator-jignesh-chhatpar.jpg', fallback: 'JC' }
];

function creatorProfileCard(profile) {
  const profileImage = profile.image
    ? `<img loading="lazy" src="${profile.image}" alt="${profile.name} YouTube channel profile" onerror="this.hidden=true;this.parentElement.classList.add('is-fallback')">`
    : `<span class="creator-fallback" aria-hidden="true">${profile.fallback}</span>`;
  return `<article class="creator-profile-card"><div class="creator-avatar" data-fallback="${profile.fallback}">${profileImage}</div><span class="sr-only">${profile.name} ${profile.handle}</span></article>`;
}

const creatorMarquee = `<div class="creator-marquee" aria-label="Creators I have worked with"><div class="creator-marquee-track">${creatorProfiles.map(creatorProfileCard).join('')}${creatorProfiles.map(creatorProfileCard).join('')}</div></div>`;

const creativeDirectionCopy = `Every shoot began with a location recce to identify spaces that aligned with the brand aesthetic and storytelling requirements. I contributed to location planning, shot composition, camera angles, transitions, and on-set creative direction, ensuring each frame remained visually engaging, aesthetically cohesive, and aligned with the intended brand narrative. The focus was on creating reels that felt dynamic, polished, and visually memorable.`;

const creativeReelIds = [
  'DPv744LiOHz', 'DNf0MZsPslE', 'DTsqxTHkp3o',
  'DJI657PzRof', 'C-nOC1fSQTi', 'C7RVTMHy66Y'
];

function creativeReelCard(id, index) {
  const url = `https://www.instagram.com/reel/${id}/`;
  return `
    <article class="creative-reel-card">
      <blockquote class="instagram-media" data-instgrm-permalink="${url}" data-instgrm-version="14">
        <a class="creative-reel-placeholder" href="${url}" target="_blank" rel="noopener">Watch reel ${index + 1}</a>
      </blockquote>
      <a class="creative-reel-link" href="${url}" target="_blank" rel="noopener" aria-label="Open reel ${index + 1} on Instagram">Open on Instagram ↗</a>
    </article>`;
}

function buildCreativeDirectionSection() {
  const section = document.createElement('section');
  section.className = 'wrap creative-direction-section';
  section.id = 'creative-direction';
  section.innerHTML = `<div class="creative-direction-panel"><a class="creative-photo" href="images/creative-direction/bts-collage.png" target="_blank" rel="noopener"><img loading="lazy" src="images/creative-direction/bts-collage.png" alt="Six behind-the-scenes photos showing the crew filming indoors and outdoors"></a><div class="creative-direction-copy"><h2>Creative Direction</h2><p>${creativeDirectionCopy}</p><div class="creative-featured-video"><iframe title="Featured creative direction video" src="https://drive.google.com/file/d/1KDvOZLzAGj6dHkGTCJBpLUuZP1q8XNfZ/preview" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe><a href="https://drive.google.com/file/d/1KDvOZLzAGj6dHkGTCJBpLUuZP1q8XNfZ/view" target="_blank" rel="noopener">Open featured video ↗</a></div></div></div>`;
  section.insertAdjacentHTML('beforeend', `
    <section class="creative-reels" aria-labelledby="creative-reels-title">
      <div class="creative-reels-heading">
        <h3 id="creative-reels-title">Instagram Reels</h3>
      </div>
      <div class="creative-reels-grid">
        ${creativeReelIds.map(creativeReelCard).join('')}
      </div>
    </section>`);
  return section;
}

const strategySection = document.querySelector('#strategy');
if (strategySection && !document.querySelector('.collaborations-section')) {
  const collaborationsSection = document.createElement('section');
  collaborationsSection.className = 'wrap collaborations-section';
  collaborationsSection.id = 'collaborations';
  collaborationsSection.innerHTML = `<header class="sectionhead"><h2 class="hand">Creators I have worked with</h2></header>${creatorMarquee}<div class="collab-grid"><div class="collab-column"><div class="videos">${collaborationData.filter(item => item.format === 'horizontal').map(collaborationCard).join('')}</div></div><div class="collab-column"><div class="videos collab-shorts">${collaborationData.filter(item => item.format === 'vertical').map(collaborationCard).join('')}</div></div></div>`;
  strategySection.before(collaborationsSection, buildCreativeDirectionSection());
  const instagramEmbed = document.createElement('script');
  instagramEmbed.src = 'https://www.instagram.com/embed.js';
  instagramEmbed.async = true;
  document.head.append(instagramEmbed);
  const creatorContentsLink = document.querySelector('#contents a[href="#collaborations"]');
  if (creatorContentsLink) {
    creatorContentsLink.querySelector('b').textContent = 'Creators I have worked with';
    if (!document.querySelector('#contents a[href="#creative-direction"]')) {
      const creativeContentsLink = document.createElement('a');
      creativeContentsLink.href = '#creative-direction';
      creativeContentsLink.innerHTML = '<span>3.</span><b>Creative direction</b><small>Explore work ↗</small>';
      creatorContentsLink.after(creativeContentsLink);
    }
  }
  document.querySelectorAll('#contents .contents a').forEach((link, index) => {
    const number = link.querySelector('span');
    if (number) number.textContent = `${index + 1}.`;
  });
}

let active;document.querySelectorAll('.poster').forEach(b=>b.addEventListener('click',async()=>{if(active){active.screen.replaceChildren(active.poster);active.screen.classList.remove('playing')}const screen=b.parentElement,d=b.dataset;active={screen,poster:b};screen.classList.add('playing');const f=document.createElement('iframe');f.title='Social video player';f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen; clipboard-write; web-share';f.allowFullscreen=true;f.referrerPolicy='strict-origin-when-cross-origin';if(d.type==='ig'){f.dataset.ig='1';f.src='https://www.instagram.com/reel/'+d.id+'/embed/'}else{f.src='https://www.youtube.com/embed/'+d.id+'?autoplay=1&playsinline=1&start='+d.start+(location.protocol==='file:'?'':'&origin='+encodeURIComponent(location.origin))}screen.replaceChildren(f);try{const url='videos/'+d.id+'.mp4';const r=await fetch(url,{method:'HEAD'});if(r.ok&&r.headers.get('content-type')?.includes('video/')&&screen.contains(f)){const v=document.createElement('video');v.src=url;v.controls=true;v.autoplay=true;v.playsInline=true;f.replaceWith(v)}}catch{} }));

document.querySelectorAll('.skillbox-feature').forEach(showcase => {
  const images = [...showcase.querySelectorAll('img')];
  const arrows = showcase.querySelectorAll('.skillbox-arrows g > path');

  function positionArrows() {
    const origin = showcase.getBoundingClientRect();
    const boxes = images.map(image => image.getBoundingClientRect());
    arrows.forEach((path, index) => {
      const from = boxes[index];
      const to = boxes[index + 1];
      if (!from.height || !to.height) return;
      let curve;
      if (to.top >= from.bottom - 1) {
        const x = from.left + from.width * .35 - origin.left;
        const y = from.bottom - origin.top + 3;
        const endX = to.left + to.width * .6 - origin.left;
        const endY = to.top - origin.top - 4;
        const mid = (y + endY) / 2;
        curve = `M ${x} ${y} C ${x} ${mid}, ${endX} ${mid}, ${endX} ${endY}`;
      } else {
        const x = from.right - origin.left + 2;
        const endX = to.left - origin.left - 4;
        const y = from.top + from.height * (index ? .28 : .65) - origin.top;
        const endY = to.top + to.height * (index ? .47 : .4) - origin.top;
        const mid = (x + endX) / 2;
        curve = `M ${x} ${y} C ${mid} ${y}, ${mid} ${endY}, ${endX} ${endY}`;
      }
      path.setAttribute('d', curve);
    });
  }

  positionArrows();
  window.addEventListener('resize', positionArrows);
  if ('ResizeObserver' in window) {
    const observer = new ResizeObserver(positionArrows);
    [showcase, ...images].forEach(element => observer.observe(element));
  }
  images.forEach(image => image.addEventListener('load', positionArrows));
});

// Page scrolling drives the deck. Touch gestures inside the pinned deck take one step.
const accounts = document.querySelector('#management');
const stage = accounts.querySelector('.accounts-stage');
const viewport = accounts.querySelector('.accounts-window');
const accountsTitle = stage.querySelector('h2');
const track = accounts.querySelector('.accounts-track');
const slides = [...track.children];
let boundaries = [];
let frame = 0;

function paintAccounts() {
  frame = 0;
  const sectionRect = accounts.getBoundingClientRect();
  const stageHeight = stage.clientHeight;
  const maxDistance = Math.max(0, accounts.offsetHeight - stageHeight);
  const distance = Math.min(maxDistance, Math.max(0, -sectionRect.top));
  const isEnded = sectionRect.bottom <= stageHeight;
  const isPinned = sectionRect.top <= 0 && !isEnded;
  stage.classList.toggle('is-pinned', isPinned);
  stage.classList.toggle('is-ended', isEnded);
  const index = boundaries.findIndex(item => distance < item.end);
  const current = index < 0 ? boundaries.length - 1 : index;
  if (current < 0) return;
  // Move exactly one viewport per account; percentage transforms on the
  // multi-slide flex track can otherwise translate the whole track away.
  track.style.transform = `translateX(${-current * viewport.clientWidth}px)`;
  slides.forEach((slide, i) => {
    const { start, travel, entryHold } = boundaries[i];
    const slideOffset = Math.min(travel, Math.max(0, distance - start - entryHold));
    slide.style.transform = slideOffset ? `translateY(${-slideOffset}px)` : '';
    slide.inert = i !== current;
  });
}

function measureAccounts() {
  const height = stage.clientHeight;
  const stageStyle = getComputedStyle(stage);
  const viewportStyle = getComputedStyle(viewport);
  const titleStyle = getComputedStyle(accountsTitle);
  const mediaSpace = height - accountsTitle.offsetHeight - parseFloat(titleStyle.marginBottom)
    - parseFloat(stageStyle.paddingTop) - parseFloat(stageStyle.paddingBottom)
    - parseFloat(viewportStyle.paddingTop) - parseFloat(viewportStyle.paddingBottom);
  accounts.style.setProperty('--account-media-space', `${Math.max(0, mediaSpace)}px`);
  const space = viewport.clientHeight - parseFloat(viewportStyle.paddingTop) - parseFloat(viewportStyle.paddingBottom);
  const step = Math.round(Math.max(200, Math.min(430, height * .52)));
  let end = 0;
  boundaries = slides.map(slide => {
    const start = end;
    const travel = Math.max(0, slide.offsetHeight - space);
    // Reserve extra scroll only when a slide's content extends below the frame.
    const duration = Math.max(step, travel + 160);
    end += duration;
    return { start, end, travel, entryHold: duration - travel - 80 };
  });
  accounts.style.height = `${height + end}px`;
  paintAccounts();
}

accounts.classList.add('scroll-deck');
measureAccounts();
if ('ResizeObserver' in window) {
  const deckObserver = new ResizeObserver(measureAccounts);
  [stage, accountsTitle, viewport, ...slides].forEach(element => deckObserver.observe(element));
} else {
  window.addEventListener('resize', measureAccounts);
  window.addEventListener('load', measureAccounts);
}
window.addEventListener('scroll', () => {
  if (!frame) frame = requestAnimationFrame(paintAccounts);
}, { passive: true });

const touchDeck = matchMedia('(max-width: 850px) and (pointer: coarse)');
let deckGesture;

stage.addEventListener('touchstart', event => {
  deckGesture = null;
  if (!touchDeck.matches || event.touches.length !== 1) return;
  const { clientX, clientY } = event.touches[0];
  deckGesture = { x: clientX, y: clientY, captured: false, stepped: false };
}, { passive: true });

stage.addEventListener('touchmove', event => {
  if (!deckGesture || event.touches.length !== 1 || !event.cancelable) return;
  const { clientX, clientY } = event.touches[0];
  const delta = deckGesture.y - clientY;
  const rect = accounts.getBoundingClientRect();
  const distance = Math.max(0, -rect.top);
  const current = boundaries.findIndex(item => distance < item.end);
  if (!deckGesture.captured) {
    if (!delta) return;
    if (Math.abs(delta) <= Math.abs(clientX - deckGesture.x)
        || rect.top > 24 || rect.bottom <= stage.clientHeight || current < 0
        || (current === 0 && delta < 0 && distance <= 1)
        || (current === slides.length - 1 && delta > 0
          && distance >= boundaries[current].start + boundaries[current].entryHold + boundaries[current].travel - 1)) {
      deckGesture = null;
      return;
    }
    deckGesture.captured = true;
  }

  // Keep the rest of a long flick from carrying over to the next account.
  event.preventDefault();
  if (deckGesture.stepped || Math.abs(delta) < 28 || current < 0) return;
  deckGesture.stepped = true;
  const { start, travel, entryHold } = boundaries[current];
  const contentEnd = start + entryHold + travel;
  let target = start;
  if (delta > 0) {
    // Short screens may need a swipe to reveal the bottom of a taller slide.
    target = travel > 0 && distance < contentEnd - 1
      ? Math.min(contentEnd, Math.max(distance, start + entryHold) + viewport.clientHeight * .75)
      : boundaries[current + 1]?.start ?? boundaries[current].end;
  } else if (!travel || distance <= start + entryHold + 1) {
    target = boundaries[current - 1]?.start ?? 0;
  } else {
    target = Math.max(start, distance - viewport.clientHeight * .75);
  }
  // Round the landing point up so fractional section positions still cross the slide boundary.
  window.scrollTo({ top: Math.ceil(window.scrollY + rect.top + target), behavior: 'instant' });
}, { passive: false });
