import React, { useEffect, useState } from "react";

const SECTIONS = ["home", "projects", "skills", "about", "contact"];

const Navbar = () => {
    const [currentSection, setCurrentSection] = useState("home");
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    // Highlight the section that is currently on screen.
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) setCurrentSection(entry.target.id);
                });
            },
            { rootMargin: "-45% 0px -50% 0px" }
        );
        SECTIONS.forEach((id) => {
            const el = document.getElementById(id);
            if (el) observer.observe(el);
        });
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 12);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    // Close the mobile menu with Escape.
    useEffect(() => {
        if (!mobileMenuOpen) return;
        const onKey = (e) => e.key === "Escape" && setMobileMenuOpen(false);
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [mobileMenuOpen]);

    const scrollToSection = (section) => {
        setCurrentSection(section);
        setMobileMenuOpen(false);
        const element = document.getElementById(section);
        if (element) {
            element.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <>
            <nav
                className={
                    "fixed top-0 w-full z-50 transition-[background-color,box-shadow] duration-300 " +
                    (mobileMenuOpen
                        ? "bg-[#282C33]"
                        : scrolled
                          ? "bg-[#282C33]/95 backdrop-blur shadow-[0_1px_0_0_rgba(171,178,191,0.25)]"
                          : "bg-[#282C33]")
                }
            >
                <div className="px-4 sm:px-6 md:px-12 lg:px-16 xl:px-[171px]">
                    <div className="flex items-center justify-between h-14">
                        <button
                            type="button"
                            onClick={() => scrollToSection("home")}
                            className="flex items-center gap-2 md:gap-3 cursor-pointer min-w-0"
                            aria-label="Go to home"
                        >
                            <img
                                src="/images/me.webp"
                                alt="Humam"
                                className="w-8 h-8 md:w-9 md:h-9 rounded-full object-cover border border-[#C778DD] shrink-0"
                            />
                            <span className="text-sm sm:text-base md:text-lg lg:text-xl font-bold text-white truncate">
                                Humam Haidar Mohsin
                            </span>
                        </button>

                        <ul className="hidden md:flex items-center gap-4 lg:gap-8">
                            {SECTIONS.map((section) => (
                                <li data-aos="fade-down" key={section}>
                                    <button
                                        onClick={() => scrollToSection(section)}
                                        className={
                                            `relative font-medium text-sm lg:text-base transition-colors ` +
                                            (currentSection === section
                                                ? "text-white"
                                                : "text-[#C778DD] hover:text-white")
                                        }
                                    >
                                        {section}
                                    </button>
                                </li>
                            ))}
                        </ul>

                        <button
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="md:hidden text-[#ABB2BF] w-11 h-11 -mr-2 flex items-center justify-center"
                            aria-label="Toggle menu"
                            aria-expanded={mobileMenuOpen}
                            aria-controls="mobile-menu"
                        >
                            <svg
                                className="w-6 h-6"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                {mobileMenuOpen ? (
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M6 18L18 6M6 6l12 12"
                                    />
                                ) : (
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M4 6h16M4 12h16M4 18h16"
                                    />
                                )}
                            </svg>
                        </button>
                    </div>

                    <div
                        id="mobile-menu"
                        className={
                            "md:hidden grid transition-[grid-template-rows,opacity] duration-300 ease-out " +
                            (mobileMenuOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")
                        }
                        aria-hidden={!mobileMenuOpen}
                    >
                        <div className="overflow-hidden">
                            <ul className="flex flex-col py-2 border-t border-[#ABB2BF]/50">
                                {SECTIONS.map((section) => (
                                    <li key={section}>
                                        <button
                                            onClick={() => scrollToSection(section)}
                                            tabIndex={mobileMenuOpen ? 0 : -1}
                                            className={
                                                `w-full text-left font-medium py-3 text-lg flex items-center gap-3 ` +
                                                (currentSection === section
                                                    ? "text-white"
                                                    : "text-[#C778DD]")
                                            }
                                        >
                                            <span
                                                className={
                                                    "h-0.5 bg-[#C778DD] transition-all duration-300 " +
                                                    (currentSection === section ? "w-5" : "w-0")
                                                }
                                            />
                                            {section}
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Tap outside the open menu to close it */}
            {mobileMenuOpen && (
                <div
                    className="md:hidden fixed inset-0 z-40 bg-black/40"
                    onClick={() => setMobileMenuOpen(false)}
                    aria-hidden="true"
                />
            )}

            <button
                onClick={() => scrollToSection("home")}
                aria-label="Back to top"
                className={
                    "fixed bottom-5 right-4 md:bottom-8 md:right-8 z-40 w-11 h-11 border border-[#C778DD] bg-[#282C33]/90 backdrop-blur text-white text-lg transition-all duration-300 hover:bg-[#C778DD]/20 " +
                    (scrolled && currentSection !== "home"
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-4 pointer-events-none")
                }
            >
                ↑
            </button>
        </>
    );
};

export default Navbar;
