(function () {
    "use strict";

    /* Only switch on the fade-in states if this script is actually
       running. If this line never executes (script didn't load, or
       errored before this point), [data-reveal] elements stay at
       their default visible CSS state — the page never goes blank. */
    document.documentElement.classList.add("js");

    var prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    /* ---------- Sticky header background on scroll ---------- */
    try {
        var header = document.querySelector("[data-header]");
        if (header) {
            var setHeaderState = function () {
                if (window.scrollY > 24) {
                    header.classList.add("is-scrolled");
                } else {
                    header.classList.remove("is-scrolled");
                }
            };
            setHeaderState();
            window.addEventListener("scroll", setHeaderState, { passive: true });
        }
    } catch (err) {
        console.error("Header scroll state failed:", err);
    }

    /* ---------- Mobile nav toggle ---------- */
    try {
        var navToggle = document.querySelector("[data-nav-toggle]");
        var mobileNav = document.querySelector("[data-mobile-nav]");

        if (navToggle && mobileNav) {
            var closeMobileNav = function () {
                navToggle.setAttribute("aria-expanded", "false");
                mobileNav.classList.remove("is-open");
            };

            navToggle.addEventListener("click", function () {
                var isOpen = navToggle.getAttribute("aria-expanded") === "true";
                navToggle.setAttribute("aria-expanded", String(!isOpen));
                mobileNav.classList.toggle("is-open", !isOpen);
            });

            document.querySelectorAll("[data-mobile-link]").forEach(function (link) {
                link.addEventListener("click", closeMobileNav);
            });
        }
    } catch (err) {
        console.error("Mobile nav toggle failed:", err);
    }

    /* ---------- Scroll reveal ---------- */
    try {
        var revealEls = document.querySelectorAll("[data-reveal]");

        if (prefersReducedMotion || !("IntersectionObserver" in window)) {
            revealEls.forEach(function (el) { el.classList.add("is-visible"); });
        } else {
            var observer = new IntersectionObserver(
                function (entries) {
                    entries.forEach(function (entry) {
                        if (entry.isIntersecting) {
                            entry.target.classList.add("is-visible");
                            observer.unobserve(entry.target);
                        }
                    });
                },
                { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
            );
            revealEls.forEach(function (el) { observer.observe(el); });
        }
    } catch (err) {
        console.error("Scroll reveal failed:", err);
        // Fail safe: if the observer setup broke, don't leave content hidden.
        document.querySelectorAll("[data-reveal]").forEach(function (el) {
            el.classList.add("is-visible");
        });
    }
})();