let typed = new Typed(".typewriter-text",{ //using the Typed.js library to create a typewriter effect for text 
    strings:["", // "" it indicates the typing effect begin with an empty text
        "Web Developer"
    ],
    typeSpeed:100, // how fast char is typed i.e. 100 milisec
    backSpeed:70,
    loop:true // to run infinetly
})

let menuIcon = document.querySelector("#menu-icon");
let navbar = document.querySelector(".navbar");

let sections = document.querySelectorAll(".section");
let navLinks = document.querySelectorAll(".header nav a");

window.onscroll = ()=>{
    sections.forEach(sec =>{
        let top = window.scrollY; // gives us the vertical scroll position.
        let offset = sec.offsetTop -150; // gives the distance in pixels from the top of the document to the top of the current section sec.
        let height = sec.offsetHeight;   // gives the height of the current section in pixels.
        let id = sec.getAttribute('id');

        if(top >= offset && top < offset + height){
            navLinks.forEach(links =>{
                links.classList.remove('active');
                document.querySelector('header nav a[href*=' + id + ']').classList.add('active');
            });
        }
    });
};

menuIcon.onclick = () =>{
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');
}