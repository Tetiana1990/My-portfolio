/*==========================MENU SHOW=======================*/
const showMenu = (toggleId, navId) =>{
	const toggle = document.getElementById(toggleId),
	nav = document.getElementById(navId)

	if(toggle && nav){
		toggle.addEventListener('click', ()=>{
			nav.classList.toggle('show')
		})
	}
}
showMenu('nav-toggle','nav-menu')

/*==========================REMOVE MENU MOBILE====================*/
const navLink = document.querySelectorAll('.nav__link')

function linkAction(){
navLink.forEach(n => n.classList.remove('active'))
this.classList.add('active')

	const navMenu = document.getElementById('nav-menu')
	navMenu.classList.remove('show')
}
navLink.forEach(n => n.addEventListener('click', linkAction))

/*======================SCROLL SECTIONS ACTIVE LINK============*/
const sections = document.querySelectorAll('section[id]')

const scrollActive = () =>{
	const scrollDown = window.scrollY

	sections.forEach(current => {
		const sectionHeigth =current.offsetHeight,
		sectionTop = current.offsetTop - 58,
		sectionId = current.getAttribute('id'),
		sectionClass = document.querySelector('.nav__menu a[href*=' + sectionId + ']')

		if(scrollDown > sectionTop && scrollDown <= sectionTop + sectionHeigth){
			sectionClass.classList.add('active-link')
		}else{
			sectionClass.classList.remove('active-link')
		}
	})
}
window.addEventListener('scroll',scrollActive)

/*===========================SCROLL REVEAL ANIMATION=================*/
const sr = ScrollReveal({
	origin: 'top',
	distance: '60px',
	duration: 2000,
	delay: 200,
});

sr.reveal('.home__data, .about__img, .skills__subtitle, .skills__text',{});
sr.reveal('.home__img, .about__subtitle, .about__text, .skills__img',{delay: 400});
sr.reveal('.home__social-icon',{interval: 200});
sr.reveal(' .skills__data, .work__img, .contact__input',{interval: 200});

const bars = document.querySelectorAll('.skills__bar');
const works = document.querySelectorAll('.work__img');

const observer = new IntersectionObserver((entries) => {
	entries.forEach(entry => {
		if(entry.isIntersecting){
			entry.target.classList.add('animate');
			observer.unobserve(entry.target);
		}
	});
}, {
	threshold: 0.2
});
bars.forEach(bar =>
	observer.observe(bar));
	works.forEach(el => observer.observe(el));


	document.querySelector(".contact__form").addEventListener("submit",
		async (e) => {
			e.preventDefault();

			const form = e.target;
			const data = new FormData(form);

			await fetch(form.action, {
				method: "POST",
				body: data,
				headers: { "Accept": "application/json"}
			});
			window.location.href = "thank-you.html";
		});