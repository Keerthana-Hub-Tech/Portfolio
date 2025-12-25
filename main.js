// 1. Initialize Smooth Scroll with Lenis
const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    orientation: 'vertical',
    gestureOrientation: 'vertical',
    smoothWheel: true,
    wheelMultiplier: 1,
    smoothTouch: false,
    touchMultiplier: 2,
    infinite: false,
});

function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

// Connect Lenis with GSAP ScrollTrigger
lenis.on('scroll', ScrollTrigger.update);

gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
});

gsap.ticker.lagSmoothing(0);

// 2. Custom Cursor
const cursorFollower = document.querySelector(".cursor-follower");
const cursorDot = document.querySelector(".cursor-dot");
let mouseX = 0;
let mouseY = 0;
let followerX = 0;
let followerY = 0;

document.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    gsap.to(cursorDot, {
        x: mouseX,
        y: mouseY,
        duration: 0.1,
    });
});

// Smooth follower cursor
function animateCursor() {
    const diffX = mouseX - followerX;
    const diffY = mouseY - followerY;
    
    followerX += diffX * 0.1;
    followerY += diffY * 0.1;
    
    gsap.set(cursorFollower, {
        x: followerX,
        y: followerY,
    });
    
    requestAnimationFrame(animateCursor);
}
animateCursor();

// Cursor interactions
const interactiveElements = document.querySelectorAll("a, button, .project-item, .skill-group");
interactiveElements.forEach((el) => {
    el.addEventListener("mouseenter", () => {
        gsap.to(cursorFollower, {
            scale: 1.5,
            opacity: 0.8,
            duration: 0.3,
        });
        gsap.to(cursorDot, {
            scale: 1.5,
            duration: 0.3,
        });
    });
    
    el.addEventListener("mouseleave", () => {
        gsap.to(cursorFollower, {
            scale: 1,
            opacity: 0.5,
            duration: 0.3,
        });
        gsap.to(cursorDot, {
            scale: 1,
            duration: 0.3,
        });
    });
});

// Hide cursor on mobile
if (window.innerWidth <= 768) {
    cursorFollower.style.display = "none";
    cursorDot.style.display = "none";
}

// 3. Navbar scroll effect
const navbar = document.querySelector(".navbar");
let lastScroll = 0;

window.addEventListener("scroll", () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }
    
    lastScroll = currentScroll;
});

// 4. GSAP Scroll Animations
gsap.registerPlugin(ScrollTrigger);

// Hero animations
gsap.timeline()
    .from(".reveal-text", {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
    })
    .from(".hero-title", {
        y: 100,
        opacity: 0,
        duration: 1.2,
        ease: "power4.out",
    }, "-=0.5")
    .from(".hero-subtitle", {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
    }, "-=0.8")
    .from(".hero-description", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: "power2.out",
    }, "-=0.6")
    .from(".hero-cta", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: "power2.out",
    }, "-=0.4")
    .from(".hero-stats", {
        scale: 0.8,
        opacity: 0,
        duration: 1,
        ease: "back.out(1.7)",
    }, "-=0.6");

// Section reveal animations
const sections = document.querySelectorAll("section:not(.hero)");
sections.forEach((section) => {
    const elements = section.querySelectorAll(".section-label, .section-title, .about-grid, .project-item, .skills-grid, .timeline-item, .cert-grid, .languages-list, .contact-title, .contact-subtitle, .contact-info, .contact-links");
    
    elements.forEach((el, index) => {
        gsap.from(el, {
            scrollTrigger: {
                trigger: section,
                start: "top 75%",
                end: "bottom 25%",
                toggleActions: "play none none none",
            },
            y: 60,
            opacity: 0,
            duration: 1,
            delay: index * 0.1,
            ease: "power3.out",
        });
    });
});

// Project items hover animation
const projectItems = document.querySelectorAll(".project-item");
projectItems.forEach((item) => {
    item.addEventListener("mouseenter", () => {
        gsap.to(item.querySelector(".project-number"), {
            opacity: 0.2,
            scale: 1.1,
            duration: 0.3,
        });
    });
    
    item.addEventListener("mouseleave", () => {
        gsap.to(item.querySelector(".project-number"), {
            opacity: 0.1,
            scale: 1,
            duration: 0.3,
        });
    });
});

// Skill groups animation
const skillGroups = document.querySelectorAll(".skill-group");
skillGroups.forEach((group, index) => {
    gsap.from(group, {
        scrollTrigger: {
            trigger: group,
            start: "top 85%",
        },
        scale: 0.9,
        opacity: 0,
        duration: 0.6,
        delay: index * 0.1,
        ease: "back.out(1.2)",
    });
});

// Timeline items animation
const timelineItems = document.querySelectorAll(".timeline-item");
timelineItems.forEach((item, index) => {
    gsap.from(item, {
        scrollTrigger: {
            trigger: item,
            start: "top 85%",
            toggleActions: "play none none none",
        },
        x: -50,
        opacity: 0,
        duration: 0.8,
        delay: index * 0.2,
        ease: "power3.out",
    });
});

// Certifications animation
const certItems = document.querySelectorAll(".cert-item");
certItems.forEach((item, index) => {
    gsap.from(item, {
        scrollTrigger: {
            trigger: item,
            start: "top 85%",
            toggleActions: "play none none none",
        },
        scale: 0.9,
        opacity: 0,
        duration: 0.6,
        delay: index * 0.15,
        ease: "back.out(1.2)",
    });
});

// Languages animation
const languageTags = document.querySelectorAll(".language-tag");
languageTags.forEach((tag, index) => {
    gsap.from(tag, {
        scrollTrigger: {
            trigger: tag,
            start: "top 85%",
        },
        y: 30,
        opacity: 0,
        duration: 0.5,
        delay: index * 0.1,
        ease: "power2.out",
    });
});

// Stats counter animation
const statNumbers = document.querySelectorAll(".stat-number");
statNumbers.forEach((stat) => {
    const target = stat.textContent;
    const isNumber = !isNaN(target);
    
    if (isNumber) {
        const numTarget = parseFloat(target);
        gsap.to({ value: 0 }, {
            value: numTarget,
            duration: 2,
            ease: "power2.out",
            scrollTrigger: {
                trigger: stat,
                start: "top 80%",
                once: true,
            },
            onUpdate: function() {
                stat.textContent = this.targets()[0].value.toFixed(2);
            },
        });
    }
});

// 5. Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
        const href = this.getAttribute("href");
        if (href !== "#" && href !== "") {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                lenis.scrollTo(target, {
                    offset: -100,
                    duration: 1.5,
                });
            }
        }
    });
});

// 6. Mobile menu toggle (if needed in future)
const mobileMenuToggle = document.querySelector(".mobile-menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("active");
        mobileMenuToggle.classList.toggle("active");
    });
}

// 7. Parallax effect for hero background
gsap.to(".hero::before", {
    scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "bottom top",
        scrub: true,
    },
    y: "50%",
    ease: "none",
});

// 8. Text reveal animation
const revealElements = document.querySelectorAll(".reveal-text, .section-label");
revealElements.forEach((el) => {
    gsap.from(el, {
        scrollTrigger: {
            trigger: el,
            start: "top 85%",
        },
        clipPath: "inset(0 100% 0 0)",
        duration: 1,
        ease: "power3.out",
    });
});

// 9. Performance optimization - reduce motion for users who prefer it
if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    lenis.options.duration = 0;
    gsap.globalTimeline.timeScale(0);
}

// 10. Initialize on load
window.addEventListener("load", () => {
    document.body.classList.add("loaded");
    gsap.from("body", {
        opacity: 0,
        duration: 0.5,
    });
});

// 12. Contact form submission
document.addEventListener("DOMContentLoaded", () => {
    const contactForm = document.getElementById("contact-form");
    const formMessage = document.getElementById("form-message");
    
    if (contactForm) {
        contactForm.addEventListener("submit", async (e) => {
            e.preventDefault();
            
            const formData = {
                name: document.getElementById("name").value,
                email: document.getElementById("email").value,
                subject: document.getElementById("subject").value,
                message: document.getElementById("message").value
            };
            
            // Create mailto link
            const emailBody = `Name: ${formData.name}%0D%0AEmail: ${formData.email}%0D%0A%0D%0AMessage:%0D%0A${formData.message}`;
            const mailtoLink = `mailto:keerthana.v.n.2006@gmail.com?subject=${encodeURIComponent(formData.subject)}&body=${emailBody}`;
            
            // Show success message
            formMessage.className = "form-message success";
            formMessage.textContent = "Opening email client... Redirecting to your default email app.";
            formMessage.style.display = "block";
            
            // Open email client
            window.location.href = mailtoLink;
            
            // Reset form after a delay
            setTimeout(() => {
                contactForm.reset();
                formMessage.style.display = "none";
            }, 3000);
        });
    }
    
    // Ensure all links are clickable
    const allLinks = document.querySelectorAll("a");
    allLinks.forEach(link => {
        link.style.pointerEvents = "auto";
        link.style.cursor = "pointer";
    });
});

// Show toast notification
function showEmailToast() {
    // Remove existing toast if any
    const existingToast = document.querySelector(".email-toast");
    if (existingToast) {
        existingToast.remove();
    }
    
    // Create toast
    const toast = document.createElement("div");
    toast.className = "email-toast";
    toast.innerHTML = `
        <svg viewBox="0 0 20 20" fill="currentColor">
            <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
        </svg>
        <span>Email copied to clipboard!</span>
    `;
    
    document.body.appendChild(toast);
    
    // Trigger animation
    setTimeout(() => {
        toast.classList.add("show");
    }, 10);
    
    // Remove after 3 seconds
    setTimeout(() => {
        toast.classList.remove("show");
        setTimeout(() => {
            toast.remove();
        }, 300);
    }, 3000);
}

// 11. Social and project links are now updated in HTML:
// LinkedIn: https://www.linkedin.com/in/keerthana-venkatesh-44a145289/
// GitHub Profile: https://github.com/Keerthana-Hub-Tech
// Smart Fridge: https://github.com/Keerthana-Hub-Tech/Smart_Fridge
// Photo App: https://github.com/Keerthana-Hub-Tech/photo-app-project
