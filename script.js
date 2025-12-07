let circle = document.querySelector('#circle');
let active = 3;
let mncircles = document.querySelectorAll(".mncircle");
let secs = document.querySelectorAll(".second");

gsap.to(mncircles[active-1], {
    opacity: .5
})
gsap.to(secs[active-1], {
    opacity: 1
})
gsap.from("#panel", {
    opacity: 0,
    duration: 2
})

mncircles.forEach(function(circ, idx) {
    circ.addEventListener("click", function(){
        gsap.to(circle, {
            rotate: (3-(idx+1))*10,
            ease: Expo.easeInOut,
            duration: 1
        })
        grayout();
        gsap.to(this, {
            opacity: .5
        })
        gsap.to(secs[idx],{
            opacity: 1,
        })
    })
})

function grayout(){
    gsap.to(mncircles, {
        opacity: .08
    })
    gsap.to(secs, {
        opacity: 0.4
    })
}

gsap.to(circle, {
    rotate: 0,
    ease: Expo.easeInOut,
    duration: 2,
})