import React, { useEffect, useRef, useState } from "react";
import { projects } from "../data/projects";

const ProjectModal = ({ project, onClose }) => {
    const [index, setIndex] = useState(0);
    const total = project.gallery.length;
    const current = project.gallery[index];
    const touchStart = useRef(null);

    const next = () => setIndex((i) => (i + 1) % total);
    const prev = () => setIndex((i) => (i - 1 + total) % total);

    const onTouchStart = (e) => {
        const t = e.touches[0];
        touchStart.current = { x: t.clientX, y: t.clientY };
    };
    const onTouchEnd = (e) => {
        if (!touchStart.current || total < 2) return;
        const t = e.changedTouches[0];
        const dx = t.clientX - touchStart.current.x;
        const dy = t.clientY - touchStart.current.y;
        touchStart.current = null;
        if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
            if (dx < 0) next();
            else prev();
        }
    };

    useEffect(() => {
        const onKey = (e) => {
            if (e.key === "Escape") onClose();
            if (e.key === "ArrowRight") setIndex((i) => (i + 1) % total);
            if (e.key === "ArrowLeft") setIndex((i) => (i - 1 + total) % total);
        };
        window.addEventListener("keydown", onKey);
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        return () => {
            window.removeEventListener("keydown", onKey);
            document.body.style.overflow = previousOverflow;
        };
    }, [onClose, total]);

    return (
        <div
            className="fixed inset-0 z-[100] bg-black/80 flex items-start sm:items-center justify-center p-0 sm:p-6 overflow-y-auto overscroll-contain"
            onClick={onClose}
            role="dialog"
            aria-modal="true"
            aria-label={project.title}
        >
            <div
                className="relative w-full max-w-5xl bg-[#282C33] sm:border border-[#ABB2BF] min-h-full sm:min-h-0 sm:my-auto"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="sticky top-0 z-10 bg-[#282C33] flex items-center justify-between gap-4 px-4 md:px-6 py-2 sm:py-3 border-b border-[#ABB2BF]">
                    <h3 className="text-xl md:text-3xl text-white">
                        {project.title}
                    </h3>
                    <button
                        onClick={onClose}
                        autoFocus
                        aria-label="Close"
                        className="text-[#ABB2BF] hover:text-white text-2xl leading-none w-11 h-11 -mr-2 flex items-center justify-center shrink-0"
                    >
                        ✕
                    </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-5 gap-0">
                    {/* Gallery */}
                    <div className="lg:col-span-3 p-4 md:p-6 border-b lg:border-b-0 lg:border-r border-[#ABB2BF]">
                        <div
                            className="relative border border-[#ABB2BF] bg-black/30 flex items-center justify-center touch-pan-y select-none"
                            onTouchStart={onTouchStart}
                            onTouchEnd={onTouchEnd}
                        >
                            <img
                                key={current.src}
                                src={current.src}
                                alt={current.caption}
                                draggable={false}
                                className="w-full max-h-[55vh] sm:max-h-[60vh] object-contain"
                            />
                            {total > 1 && (
                                <>
                                    <button
                                        onClick={prev}
                                        aria-label="Previous image"
                                        className="absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-9 sm:h-9 bg-[#282C33]/90 border border-[#ABB2BF] text-white hover:bg-[#C778DD]/30"
                                    >
                                        ←
                                    </button>
                                    <button
                                        onClick={next}
                                        aria-label="Next image"
                                        className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-9 sm:h-9 bg-[#282C33]/90 border border-[#ABB2BF] text-white hover:bg-[#C778DD]/30"
                                    >
                                        →
                                    </button>
                                </>
                            )}
                        </div>
                        <p className="text-[#ABB2BF] text-sm md:text-base mt-2">
                            <span className="text-[#C778DD]">{index + 1}/{total}</span> · {current.caption}
                        </p>
                        {total > 1 && (
                            <p className="sm:hidden text-xs text-[#ABB2BF]/70 mt-1">Swipe the image to browse</p>
                        )}

                        {total > 1 && (
                            <div className="flex gap-2 mt-3 overflow-x-auto pb-1 snap-x">
                                {project.gallery.map((img, i) => (
                                    <button
                                        key={img.src}
                                        onClick={() => setIndex(i)}
                                        aria-label={img.caption}
                                        className={`shrink-0 snap-start w-20 h-14 border ${
                                            i === index ? "border-[#C778DD]" : "border-[#ABB2BF]/40 opacity-70 hover:opacity-100"
                                        }`}
                                    >
                                        <img src={img.src} alt="" loading="lazy" className="w-full h-full object-cover object-top" />
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Details */}
                    <div className="lg:col-span-2 p-4 md:p-6 flex flex-col gap-4">
                        <p className="text-white text-base md:text-lg">{project.tagline}</p>

                        <div className="flex items-center gap-2 text-sm md:text-base">
                            <span className="text-[#ABB2BF]">My role:</span>
                            <span className="text-white border border-[#C778DD] px-2">{project.role}</span>
                        </div>

                        <div className="flex flex-wrap gap-x-3 gap-y-1 text-sm md:text-base text-[#C778DD]">
                            {project.technologies.map((tech) => (
                                <span key={tech}>{tech}</span>
                            ))}
                        </div>

                        <div className="space-y-3 text-[#ABB2BF] text-sm md:text-base leading-relaxed">
                            {project.description.map((paragraph, i) => (
                                <p key={i}>{paragraph}</p>
                            ))}
                        </div>

                        <ul className="space-y-1 text-sm md:text-base text-[#ABB2BF]">
                            {project.highlights.map((item) => (
                                <li key={item} className="flex gap-2">
                                    <span className="text-[#C778DD]">▹</span>
                                    {item}
                                </li>
                            ))}
                        </ul>

                        <div className="flex flex-wrap gap-3 mt-auto pt-2">
                            {project.links.map((link) => (
                                <a
                                    key={link.url}
                                    href={link.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="px-4 py-2 sm:py-1 border border-[#C778DD] text-white hover:bg-[#C778DD]/20 transition"
                                >
                                    {link.label} ↗
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const Projects = () => {
    const [selected, setSelected] = useState(null);

    return (
        <section
            id="projects"
            className="py-12 md:py-16 lg:py-20 px-4 sm:px-6 md:px-12 lg:px-16 xl:px-[171px] bg-[#282C33]"
        >
            <div>
                <div className="flex flex-col gap-2 mb-8 md:mb-12" data-aos="fade-up">
                    <div className="flex items-center gap-3 md:gap-6 w-full sm:w-auto">
                        <h2 className="text-2xl md:text-3xl lg:text-4xl text-[#C778DD] font-semibold whitespace-nowrap">
                            <span className="bg-white bg-clip-text text-transparent">projects</span>
                        </h2>
                        <div className="h-0.5 bg-[#C778DD] grow sm:w-32 md:w-64 lg:w-[530px] my-3"></div>
                    </div>
                    <p className="text-[#ABB2BF] text-base md:text-lg">
                        A few things I've built, on my own and with teams. Hit <span className="text-white">more</span> on any of them to see inside.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 items-stretch">
                    {projects.map((project, i) => (
                        <div
                            key={project.id}
                            className="border border-[#ABB2BF] bg-[#282C33] flex flex-col"
                            data-aos="zoom-in"
                            data-aos-delay={(i % 3) * 100}
                        >
                            <button
                                onClick={() => setSelected(project)}
                                className="block aspect-video bg-black/30 overflow-hidden"
                                aria-label={`Open ${project.title}`}
                            >
                                <img
                                    src={project.cover}
                                    alt={`${project.title} preview`}
                                    loading="lazy"
                                    className="h-full w-full object-cover object-top hover:scale-105 transition-transform duration-500"
                                />
                            </button>

                            <div className="border-y border-[#ABB2BF] px-2 py-1">
                                <div className="flex flex-wrap gap-x-3 gap-y-0.5 text-sm md:text-base text-[#ABB2BF]">
                                    {project.technologies.map((tech) => (
                                        <span key={tech}>{tech}</span>
                                    ))}
                                </div>
                            </div>

                            <div className="px-1 mx-2 grow">
                                <h3 className="text-2xl text-white my-2">{project.title}</h3>
                                <p className="text-[#ABB2BF] text-sm md:text-base lg:text-lg">
                                    {project.tagline}
                                </p>
                                <p className="text-sm text-[#C778DD] mt-2">My role: {project.role}</p>
                            </div>

                            <div className="p-3 md:p-4">
                                <button
                                    onClick={() => setSelected(project)}
                                    className="inline-block px-5 py-2 sm:py-1 border border-[#C778DD] text-white text-lg hover:bg-[#C778DD]/20 active:bg-[#C778DD]/30 transition"
                                >
                                    more →
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
        </section>
    );
};

export default Projects;
