import React from "react";

const Skills = () => {
    const skillCategories = [
        {
            category: "Frontend",
            skills: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js"],
        },
        {
            category: "Backend",
            skills: ["C#", ".NET", "ASP.NET Core", "REST APIs"],
        },
        {
            category: "Databases",
            skills: ["SQL", "PostgreSQL", "Supabase"],
        },
        {
            category: "Tools",
            skills: ["Git", "GitHub"],
        },
        {
            category: "Beyond code",
            skills: ["Graphic design", "Sales", "Communication", "Office (Word & Excel)"],
        },
        {
            category: "Languages",
            skills: ["Arabic (native)", "English"],
        },
    ];

    return (
        <section
            id="skills"
            className="py-12 md:py-16 lg:py-24 px-4 sm:px-6 md:px-12 lg:px-16 xl:px-[171px] bg-[#282C33]"
        >
            <div>
                <div className="flex items-center gap-4 mb-12" data-aos="fade-right" data-aos-duration="800">
                    <h2 className="text-4xl text-[#C778DD] whitespace-nowrap">
                        <span className="text-white">skills</span>
                    </h2>
                    <div className="h-0.5 bg-[#C778DD] w-24 sm:w-32 md:w-48 lg:w-[220px] my-5"></div>
                </div>

                <div className="absolute hidden xl:block pointer-events-none">
                    <img src="/images/Group 36.png" alt="" />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 ml-auto max-w-xl lg:max-w-none xl:max-w-xl items-start">
                    {skillCategories.map((category, idx) => (
                        <div
                            key={category.category}
                            className="border border-[#ABB2BF]"
                            data-aos="flip-left"
                            data-aos-duration="800"
                            data-aos-delay={idx * 100}
                        >
                            <div className="px-3 md:px-4 py-2 border-b border-[#ABB2BF]">
                                <h3 className="text-base md:text-lg text-white">
                                    {category.category}
                                </h3>
                            </div>
                            <div className="flex flex-wrap gap-x-3 gap-y-1 p-2">
                                {category.skills.map((skill, idx) => (
                                    <span
                                        key={idx}
                                        className="text-sm md:text-base lg:text-lg text-[#ABB2BF]"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
