import React from "react";

const About = () => {
    const aboutText = "Hey, I'm Humam!";
    const paragraphs = [
        "I'm a Computer Science graduate from the University of Baghdad (class of 2025). I started out with C#, .NET and SQL, and these days I spend most of my time building web apps with React and Next.js, while still enjoying the backend side: APIs, databases and the logic behind the screen.",
        "I went through a six-month full-stack program at Iraqi Tech School, joined hackathons, courses and tech events, and learned the most by building real projects, like the ones above. I've also worked with .NET, PostgreSQL and Supabase.",
        "Before graduating I worked in sales for two years. It taught me how to talk to people, stay calm under pressure and own what I do, and I bring all of that to every team I join. I also have a graphic design side, so I care about how things look, not just how they work.",
    ];

    return (
        <section
            id="about"
            className="py-12 md:py-16 lg:py-20 bg-[#282C33] px-4 sm:px-6 md:px-12 lg:px-16 xl:px-[171px]"
        >
            <div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 lg:gap-20">
                    <div className="order-2 lg:order-1" data-aos="fade-right" data-aos-duration="800">
                        <div className="flex items-center gap-2 md:gap-4 mb-4 md:mb-6">
                            <h2 className="text-2xl md:text-3xl lg:text-4xl text-[#C778DD] whitespace-nowrap">
                                <span className="text-white">about-me</span>
                            </h2>
                            <div className="h-0.5 bg-[#C778DD] grow max-w-sm"></div>
                        </div>

                        <h3 className="text-lg md:text-xl font-black text-[#ABB2BF] mb-3 md:mb-6">
                            {aboutText}
                        </h3>

                        <div className="space-y-3 mb-4 md:mb-6">
                            {paragraphs.map((text, i) => (
                                <p key={i} className="text-base md:text-lg text-[#ABB2BF] font-black leading-relaxed">
                                    {text}
                                </p>
                            ))}
                        </div>

                        <a
                            href="https://github.com/HUMAM9797"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-block px-4 md:px-5 py-1 text-base md:text-lg border border-[#ABB2BF] text-white hover:bg-[#C778DD]/20 transition-colors duration-300"
                        >
                            My GitHub →
                        </a>
                    </div>

                    <div className="order-1 lg:order-2 flex justify-center lg:justify-end" data-aos="fade-left" data-aos-duration="800">
                        <div className="border border-[#ABB2BF] overflow-hidden self-start">
                            <img
                                src="/images/Group 50.png"
                                alt="Profile image"
                                className="w-full max-w-[14rem] sm:max-w-xs lg:max-w-sm h-auto"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
