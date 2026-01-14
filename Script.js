const sections=document.querySelectorAll("section");

const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add("show");
    }
  });
},{threshold:0.15});

sections.forEach(sec=>observer.observe(sec));

const navLinks=document.querySelectorAll("nav a");

window.addEventListener("scroll",()=>{
  let current="";
  sections.forEach(sec=>{
    if(pageYOffset>=sec.offsetTop-150){
      current=sec.getAttribute("id");
    }
  });

  navLinks.forEach(link=>{
    link.style.color="var(--text)";
    if(link.getAttribute("href")==="#"+current){
      link.style.color="var(--primary)";
    }
  });
});

const form = document.getElementById("contactForm");

form.addEventListener("submit", e => {
  e.preventDefault();
  alert("Message sent successfully!");
  form.reset();
});