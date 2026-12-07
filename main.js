/* Progressive enhancement: navigation, diagram and media work independently. */
'use strict';
document.documentElement.classList.add('js');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('.topnav');
if (menu && nav) {
  menu.hidden = false;
  function closeMenu(){ nav.classList.remove('open'); menu.setAttribute('aria-expanded','false'); }
  menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
  nav.addEventListener('click',e=>{if(e.target.closest('a'))closeMenu();});
  document.addEventListener('keydown',e=>{if(e.key==='Escape' && nav.classList.contains('open')){closeMenu();menu.focus();}});
  document.addEventListener('click',e=>{if(!e.target.closest('.topbar'))closeMenu();});
  window.matchMedia('(min-width:681px)').addEventListener('change',closeMenu);
  const links=[...nav.querySelectorAll('a[href^="#"]')];
  if ('IntersectionObserver' in window){
    const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){links.forEach(link=>{if(link.hash==='#'+entry.target.id)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');});}});},{rootMargin:'-15% 0px -65% 0px'});
    links.forEach(link=>{const target=document.querySelector(link.hash);if(target)observer.observe(target);});
    const heroObserver=new IntersectionObserver(entries=>{if(entries[0].isIntersecting)links.forEach(link=>link.removeAttribute("aria-current"));},{threshold:.3});
    heroObserver.observe(document.querySelector(".hero"));
  }
}
// Subtle pointer-responsive visual; no WebGL or third-party script needed.
const graphic=document.getElementById('heroGraphic');
if(graphic){
  const hero=document.querySelector('.hero');
  hero.addEventListener('pointermove',e=>{if(reduceMotion.matches||e.pointerType==='touch')return;const box=hero.getBoundingClientRect();graphic.style.setProperty('--mx',`${((e.clientX-box.left)/box.width-.5)*10}px`);graphic.style.setProperty('--my',`${((e.clientY-box.top)/box.height-.5)*10}px`);});
  hero.addEventListener('pointerleave',()=>{graphic.style.setProperty('--mx','0px');graphic.style.setProperty('--my','0px');});
  document.querySelectorAll('[data-domain]').forEach(card=>{const highlight=()=>graphic.dataset.highlight=card.dataset.domain;const clear=()=>delete graphic.dataset.highlight;card.addEventListener('mouseenter',highlight);card.addEventListener('mouseleave',clear);card.addEventListener('focusin',highlight);card.addEventListener('focusout',clear);});
}
// Photo: if the existing repository asset is unavailable, retain the initials.
const photo=document.querySelector('.story-photo img');
if(photo){const fail=()=>photo.parentElement.classList.add('missing');photo.addEventListener('error',fail);if(photo.complete&&!photo.naturalWidth)fail();}
// User-controlled carousel, gracefully handles unavailable image files.
const slider=document.getElementById('mediumSlider');
if(slider){
  const images=[...slider.querySelectorAll('img')];const controls=slider.querySelector('.slider-controls');const count=slider.querySelector('#slide-count');let index=0;
  const available=()=>images.filter(img=>img.complete&&img.naturalWidth>0);
  function show(n){const ready=available();images.forEach(img=>img.classList.remove('active'));if(!ready.length){slider.classList.remove('has-image');controls.hidden=true;return;}index=(n+ready.length)%ready.length;ready[index].classList.add('active');slider.classList.add('has-image');count.textContent=`${index+1} / ${ready.length}`;controls.hidden=ready.length<2;}
  images.forEach(img=>{img.addEventListener('load',()=>show(index));img.addEventListener('error',()=>show(index));});
  slider.querySelector('.slide-prev').addEventListener('click',()=>show(index-1));slider.querySelector('.slide-next').addEventListener('click',()=>show(index+1));
  slider.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();show(index+(e.key==='ArrowRight'?1:-1));}});show(0);
}
const year=document.getElementById('year');if(year)year.textContent=new Date().getFullYear();
