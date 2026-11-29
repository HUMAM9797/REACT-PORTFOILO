import React, { useState } from "react";

const Navbar = () => {
    const [currentSection, setCurrentSection] = useState("home");
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const scrollToSection = (section) => {
        setCurrentSection(section);
        setMobileMenuOpen(false);
        const element = document.getElementById(section);
        if (element) {
            element.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <nav className="fixed top-0 w-full bg-[#282C33] z-50">
            <div  className="px-4 sm:px-6 md:px-12 lg:px-[171px]">
                <div className="flex items-center justify-between h-14">
                    <div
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
                    </div>

                    <ul className="hidden md:flex items-center gap-4 lg:gap-8">
                        {[
                            "home",
                            "projects",
                            "skills",
                            "about",
                            "contact",
                        ].map((section) => (
                            <li data-aos="fade-down" key={section}>
                                <button
                                    onClick={() => scrollToSection(section)}
                                    className={
                                        `relative font-medium text-sm lg:text-base ` +
                                        (currentSection === section
                                            ? "text-white"
                                            : "text-[#C778DD]")
                                    }
                                >
                                    <span className="text-[#C778DD]">#</span>
                                    {section}
                                </button>
                            </li>
                        ))}
                    </ul>

                    <button
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className="md:hidden text-[#ABB2BF] p-2"
                        aria-label="Toggle menu"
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

                {mobileMenuOpen && (
                    <div className="md:hidden py-4 border-t border-[#ABB2BF]/50">
                        <ul className="flex flex-col gap-4">
                            {[
                                "home",
                                "projects",
                                "skills",
                                "about",
                                "contact",
                            ].map((section) => (
                                <li key={section}>
                                    <button
                                        onClick={() => scrollToSection(section)}
                                        className={
                                            `w-full text-left font-medium ` +
                                            (currentSection === section
                                                ? "text-white"
                                                : "text-[#C778DD]")
                                        }
                                    >
                                        <span className="text-[#C778DD]">#</span>
                                        {section}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
