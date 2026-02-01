import { gsap } from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(CustomEase, SplitText);
CustomEase.create("hop", "0.85, 0, 0.15, 1");

const counterProgress = document.querySelector('.counter h1');
const counter = { value: 0 };

document.addEventListener('DOMContentLoaded', () => {
    // Split text untuk hero header
    let split = SplitText.create(".hero-header h1", {
        type: "words",
        wordsClass: "word"
    });

    // Set initial state untuk words dengan clip reveal dari bawah
    gsap.set(".hero-header h1 .word", {
        clipPath: "polygon(0 0%, 100% 0%, 100% 0%, 0% 0%)",
        y: "100%"
    });

    const counterTl = gsap.timeline({ delay: 0.5 });
    const overlayTextTl = gsap.timeline({ delay: 0.75 });
    const revealTl = gsap.timeline({ delay: 0.5 });
    
    counterTl.to(counter, {
        value: 100,
        duration: 5,
        ease: "power2.out",
        onUpdate: () => {
            const currentValue = Math.floor(counter.value);
            if (counterProgress) {
                counterProgress.textContent = currentValue;
            }
        }
    });

    // Animasi overlay text menggunakan CustomEase "hop"
    overlayTextTl.to(".overlay-text", {
        duration: 0.75,
        y: 0,
        ease: "hop",
    }).to(".overlay-text", {
        y: "-2rem",
        duration: 0.75,
        ease: "hop",
        delay: 0.75,
    }).to(".overlay-text", {
        y: "-4rem",
        duration: 0.75,
        ease: "hop",
        delay: 0.75,
    }).to(".overlay-text", {
        y: "-6rem",
        duration: 0.75,
        ease: "hop",
        delay: 1,
    });

    revealTl.to(".img", {
        y: 0,
        opacity: 1,
        stagger: 0.05,
        duration: 1,
        ease: "hop",
    }).to(".hero-images", {
        gap: "0.75vw",
        duration: 1,
        delay: 0.5,
        ease: "hop",
    }).to(".img", {
        scale: 1,
        duration: 1,
        ease: "hop",
    },
    "<"
    ).to(".img:not(.hero-img)", {
        clipPath: "polygon(0 0, 100% 0, 100% 0%, 0% 0%)",
        duration: 1,
        stagger: 0.1,
        ease: "hop",
    })
    .to(".hero-img", {
        scale: 1.35,
        duration: 1,
        ease: "hop",
    })
    .to(".hero-overlay", {
        clipPath: "polygon(0 0, 100% 0, 100% 0%, 0% 0%)",
        duration: 1,
        ease: "hop",
    })
    .to(
        ".hero-header h1 .word",
        {
            clipPath: "polygon(0 0%, 100% 0%, 100% 100%, 0% 100%)",
            y: "0%",
            duration: 0.75,
            stagger: 0.1,
            ease: "power3.out",
        },
        "-=0.5"
    );

});
