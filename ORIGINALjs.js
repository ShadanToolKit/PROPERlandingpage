const input = document.querySelector(".input");
const ul = document.querySelector(".ul");
const sections = document.querySelectorAll(".forscroll");
const labels = document.querySelectorAll(".li");

input.addEventListener("click", (e) => {
      input.classList.add("slide");
      ul.classList.add("ul-slide");
});

document.addEventListener("click", (e) => {
    const forInput = input.contains(e.target);

           if(!forInput){
        input.classList.remove("slide");
        ul.classList.remove("ul-slide");
    }
});

window.addEventListener("scroll", () => {
    let current;

    sections.forEach((section) => {
        let y = section.offsetTop - 350;

        if (scrollY >= y){
            current = section.id;
        };
    });

    labels.forEach((label) => {
        label.classList.remove("background");

        if(label.getAttribute("href") === '#' + current){
            label.classList.add("background");
        }
    })
});

input.addEventListener("keydown", (e) => {
    if(e.key === "Enter"){
          const query = input.value.toLowerCase();

        if(!query) return;
      
        if(e.key === "Enter"){
sections.forEach((section) => {
            if(section.id === query){
                section.scrollIntoView({behavior : "smooth"});
            }
        });
        }

        input.value = "";
    }
})
