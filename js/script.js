// Toggle icon navbar 
let menuIcon= document.querySelector('#menu-icon');
let navbar =document.querySelector('.navbar');

menuIcon.onclick = () => {
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');
} 

// 46:43
let sections = document.querySelectorAll('section');
let navLinks = document.querySelectorAll('header nav a');

window.onscroll = () =>{
    sections.forEach(sec =>{
        let top = window.scrollY;
        let offset = sec.offsetTop - 150 ; 
        let height = sec.offsetHeight;
        let id= sec.getAttribute('id');

        if (top>= offset && top < offset +height){
            navLinks.forEach(links =>{
                links.classList.remove('active');
                document.querySelectorAll('header nav a[href*=' + id + ']').classList.add('active');
            });
        };
    });

    let header = document.querySelector('header');

    header.classList.toggle('sticky',window.scrollY>100);

    // remove toggle icon and nabvar when click navbar link (scroll)
    menuIcon.classList.remove('bx-x');
    navbar.classList.remove('active');


};

// scroll reveal
ScrollReveal({
    // reset : true,
    distance: '80px',
    duration:2000,
    delay:200
});

ScrollReveal().reveal('.home-content, .heading',{origin:'top'});
ScrollReveal().reveal('.home-img, .services-container, .portfolio-box, .contact form',{origin:'bottom'});
ScrollReveal().reveal('.home-content h1, .about-img', { origin: 'left' });
ScrollReveal().reveal('.home-content p, .about-content', {origin:'right'});

// typed js 
const typed = new Typed ('.multiple-text', {
    strings: ['System Administrator', 'IT Support Specialist' ],
    typeSpeed:100,
    backSpeed:100,
    backDelay:1000,
    loop: true 
    
});


const capabilityProjects = [
  {
    title: "SkinScan",
    category: "Vision & Health UI",
    summary: "Image-based skin check workflow with guided capture, risk disclaimers, and scan history.",
    stack: ["Web / Mobile UI", "Image Pipeline", "State Sync"],
    repoUrl: "https://github.com/Harvie-Mz/SkinScan",
    demoUrl: "#"
  },
  {
    title: "NotionLite",
    category: "Productivity",
    summary: "Fast block-based notes and checklists with local persistence and keyboard-first editing.",
    stack: ["Block Editor", "Local Storage", "Markdown"],
    repoUrl: "https://github.com/Harvie-Mz/NotionLite",
    demoUrl: "#"
  },
  {
    title: "AzkarElYom",
    category: "Daily Utility",
    summary: "Morning/evening adhkar tracker with counters, RTL typography, and offline support.",
    stack: ["PWA / Offline", "RTL Layout", "Counters"],
    repoUrl: "https://github.com/Harvie-Mz/AzkarElYom",
    demoUrl: "#"
  }
];

const grid = document.getElementById("projects-grid");

grid.innerHTML = capabilityProjects.map((project) => `
  <article class="project-card">
    <span class="project-tag">${project.category}</span>
    <h3>${project.title}</h3>
    <p>${project.summary}</p>
    <ul class="stack-list">
      ${project.stack.map((item) => `<li>${item}</li>`).join("")}
    </ul>
    <div class="project-links">
      <a href="${project.repoUrl}" target="_blank" rel="noopener noreferrer">Code</a>
      ${project.demoUrl && project.demoUrl !== "#"
        ? `<a href="${project.demoUrl}" target="_blank" rel="noopener noreferrer">Live</a>`
        : ""}
    </div>
  </article>
`).join("");

