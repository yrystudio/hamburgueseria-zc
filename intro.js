/* Animación de entrada: solo la primera vez en cada visita. */
try{if(sessionStorage.getItem('zc-intro')||matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('ya-visto');else sessionStorage.setItem('zc-intro','1');}catch(e){}
