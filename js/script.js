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
                document.querySelector('header nav a[href*=' + id + ']')?.classList.add('active');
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

const capabilityProjects = [
  {
    title: "SkinScan",
    category: "Mobile and machine learning",
    summary: "A mobile app that uses the phone camera and machine learning to help detect skin diseases.",
    stack: ["Flutter", "Flask", "TensorFlow"],
    repoUrl: "https://github.com/Harvie-Mz/Skin_Scan"
  },
  {
    title: "Notion-lite",
    category: "Desktop productivity",
    summary: "My own version of Notion, built as a Windows desktop app.",
    stack: ["C#", "WPF"],
    repoUrl: "https://github.com/Harvie-Mz/Notion-lite"
  },
  {
    title: "Azkar AL Youm",
    category: "Daily utility",
    summary: "Morning and evening Azkar with several tasbih methods and the option to add your own.",
    stack: ["Flutter", "Dart"],
    repoUrl: "https://github.com/Harvie-Mz/Azkar_Alyom"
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
      <a href="${project.repoUrl}" target="_blank" rel="noopener noreferrer">View code on GitHub</a>
      ${project.demoUrl && project.demoUrl !== "#"
        ? `<a href="${project.demoUrl}" target="_blank" rel="noopener noreferrer">Live</a>`
        : ""}
    </div>
  </article>
`).join("");

