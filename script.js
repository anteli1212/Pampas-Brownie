let lastScroll = 0;

const navBar = document.getElementById("navBar");

window.addEventListener("scroll", () => {
    let currentScroll = window.scrollY;

    if(currentScroll > lastScroll && currentScroll > 100){
        navBar.classList.add("hidden");
    }
    else{
        navBar.classList.remove("hidden");
    }

    lastScroll = currentScroll;
})