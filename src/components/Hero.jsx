import React from "react";

const Hero = () => {
    const scrollToContact = () => {
        const element = document.getElementById("contact");
        if (element) {
            element.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <section
            id="home"
            className="lg:min-h-screen flex items-center bg-[#282C33] pt-24 pb-8 lg:py-0 lg:pt-16 px-4 sm:px-6 md:px-12 lg:px-16 xl:px-[171px]"
        >
            <div className="flex flex-col lg:flex-row items-center w-full gap-8 md:gap-12 lg:gap-12 xl:gap-28">
                <div className="w-full lg:w-auto" data-aos="fade-right" data-aos-duration="800">
                    <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">
                        Hi, I'm Humam 👋 I'm a
                    </h1>
                    <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4 md:mb-6">
                        <span className="bg-[#C778DD] bg-clip-text text-transparent">web developer</span>
                    </h1>

                    <p className="text-base sm:text-lg text-[#ABB2BF] mb-6 md:mb-8 max-w-xl">
                        I build web apps people actually enjoy using: clean on the front, solid on the back. Take a look at what I've made.
                    </p>

                    <button
                        onClick={scrollToContact}
                        className="px-4 md:px-6 py-2 text-sm md:text-base text-white border border-[#C778DD] hover:bg-[#C778DD]/20 transition-all duration-300 transform hover:scale-105"
                    >
                        Say hi 👋
                    </button>
                </div>

                <div className="flex flex-col items-center w-full lg:w-auto max-w-[17rem] sm:max-w-xs lg:max-w-md" data-aos="fade-left" data-aos-duration="800">
                    <img
                        src="/images/Group 47.png"
                        alt="Portfolio illustration"
                        className="w-full h-auto"
                    />
                    <div className="border border-[#ABB2BF] px-2 py-1 flex items-center justify-start w-full">
                        <div className="w-3 h-3 md:w-4 md:h-4 bg-[#C778DD] mr-2 md:mr-3 shrink-0"></div>
                        <p className="text-sm md:text-base text-[#ABB2BF]">
                            Based in <span className="text-white">Baghdad, Iraq</span>
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
