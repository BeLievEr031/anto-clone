3
function Home() {
    return (
        <div className="min-h-screen bg-background font-serif">

            <main className="px-4 md:px-8 max-w-7xl mx-auto pb-8">
                <section className="mb-8 md:mb-12 pt-4 md:pt-8">
                    <p className="text-sm md:text-base leading-relaxed font-serif max-w-4xl">
                        Anto is building a multimodal foundation model for microbial
                        communities, making the gut microbiome computable for the first time. We
                        predict drug toxicity and efficacy across diverse populations and
                        optimize molecules for universal efficacy — addressing the
                        microbiome-driven causes of drug response and failures.
                    </p>
                </section>
                <section className="mb-12 md:mb-20 relative pt-4 md:pt-8">
                    <div className="absolute left-[4px] top-4 md:top-8 bottom-0 w-[2px] bg-gray-300" />
                    <div className="relative mb-6 md:mb-8 pl-6 md:pl-8 group">
                        <div className="absolute left-0 top-[6px] w-[10px] h-[10px] bg-black rounded-full z-10 transition-transform duration-300 group-hover:-translate-y-1" />
                        <div className="transition-all duration-300 rounded-sm p-4 -mx-4 -my-2 group-hover:bg-muted/80 ">
                            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 sm:gap-8 mb-3">
                                <h3 className="font-bold font-serif text-base leading-tight">
                                    Y Combinator Launch
                                </h3>
                                <span className="text-sm text-gray-500 whitespace-nowrap font-serif">
                                    October 13, 2025
                                </span>
                            </div>
                            <p className="text-sm text-gray-600 leading-relaxed font-serif">
                                Check out our LinkedIn post by{" "}
                                <a
                                    href="https://www.linkedin.com/posts/daviddegruijl_big-news-arvid-and-i-are-building-anto-activity-7383532015666610176-S6ai?utm_source=share&utm_medium=member_desktop&rcm=ACoAAChuHsIBz-2r3U_x_gTlv4HzbpzyzuFDunQ"
                                    className="underline"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    David
                                </a>{" "}
                                and{" "}
                                <a
                                    href="https://www.linkedin.com/posts/arvid-gollwitzer_david-and-i-co-founded-anto-biosciences-activity-7384596488149946368-AY8e?utm_source=share&utm_medium=member_desktop&rcm=ACoAAChuHsIBz-2r3U_x_gTlv4HzbpzyzuFDunQ"
                                    className="underline"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    Arvid
                                </a>
                                .
                            </p>
                        </div>
                    </div>
                    <div className="relative mb-6 md:mb-8 pl-6 md:pl-8 group">
                        <div className="absolute left-0 top-[6px] w-[10px] h-[10px] bg-black rounded-full z-10 transition-transform duration-300 group-hover:-translate-y-1" />
                        <div className="transition-all duration-300 rounded-sm p-4 -mx-4 -my-2 group-hover:bg-muted/80 ">
                            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 sm:gap-8 mb-3">
                                <h3 className="font-bold font-serif text-base leading-tight">
                                    Large Microbiome Language Models
                                </h3>
                                <span className="text-sm text-gray-500 whitespace-nowrap font-serif">
                                    May 28, 2025
                                </span>
                            </div>
                            <p className="text-sm text-gray-600 leading-relaxed font-serif">
                                To predict how gut bacteria interact with drugs or food compounds.
                                Read more{" "}
                                <a
                                    href="https://www.linkedin.com/posts/activity-7378958453979115520-ax4m?utm_source=share&utm_medium=member_desktop&rcm=ACoAAChuHsIBz-2r3U_x_gTlv4HzbpzyzuFDunQ"
                                    className="underline"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    here
                                </a>{" "}
                                and{" "}
                                <a
                                    href="https://www.linkedin.com/posts/c10labs_congrats-to-all-the-graduates-of-the-ai-biohub-ugcPost-7378876952687955968-1glL?utm_source=share&utm_medium=member_desktop&rcm=ACoAAChuHsIBz-2r3U_x_gTlv4HzbpzyzuFDunQ"
                                    className="underline"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    here
                                </a>
                                .
                            </p>
                        </div>
                    </div>
                    <a
                        className="relative mb-6 md:mb-8 pl-6 md:pl-8 block group"
                        href="/the-problem"
                    >
                        <div className="absolute left-0 top-[6px] w-[10px] h-[10px] bg-black rounded-full z-10 transition-transform duration-300 group-hover:-translate-y-1" />
                        <div className="transition-all duration-300 rounded-sm border-[2px] md:border-[3px] border-black bg-white p-6 group-hover:bg-muted cursor-pointer">
                            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 sm:gap-8 mb-3">
                                <h3 className="font-bold font-serif text-base leading-tight">
                                    The Problem
                                </h3>
                            </div>
                            <p className="text-sm text-gray-600 leading-relaxed font-serif">
                                Over 1 billion people take drugs where the gut microbiome dictates
                                success or failure. Current drug development treats the microbiome
                                as noise. It's not. It's signal.
                            </p>
                        </div>
                    </a>
                    <a
                        className="relative mb-6 md:mb-8 pl-6 md:pl-8 block group"
                        href="/the-solution"
                    >
                        <div className="absolute left-0 top-[6px] w-[10px] h-[10px] bg-black rounded-full z-10 transition-transform duration-300 group-hover:-translate-y-1" />
                        <div className="transition-all duration-300 rounded-sm border-[2px] md:border-[3px] border-black bg-white p-6 group-hover:bg-muted cursor-pointer">
                            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 sm:gap-8 mb-3">
                                <h3 className="font-bold font-serif text-base leading-tight">
                                    The Solution
                                </h3>
                            </div>
                            <p className="text-sm text-gray-600 leading-relaxed font-serif">
                                We made the microbiome computable. Multimodal learning +
                                computational sparsification: combine multiple data types, zero out
                                99.9% of noise, focus on the 0.1% that drives outcomes.
                            </p>
                        </div>
                    </a>
                    <div className="relative mb-6 md:mb-8 pl-6 md:pl-8 group">
                        <div className="absolute left-0 top-[6px] w-[10px] h-[10px] bg-black rounded-full z-10 transition-transform duration-300 group-hover:-translate-y-1" />
                        <div className="transition-all duration-300 rounded-sm p-4 -mx-4 -my-2 group-hover:bg-muted/80 ">
                            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 sm:gap-8 mb-3">
                                <h3 className="font-bold font-serif text-base leading-tight">
                                    Paper: MetaOmics-10T
                                </h3>
                                <span className="text-sm text-gray-500 whitespace-nowrap font-serif">
                                    February 26, 2025
                                </span>
                            </div>
                            <p className="text-sm text-gray-600 leading-relaxed font-serif">
                                The Foundational Dataset to Unlock Causal Modeling of Microbial
                                Ecosystems.
                            </p>
                        </div>
                    </div>
                    <a
                        className="relative mb-6 md:mb-8 pl-6 md:pl-8 block group"
                        href="/what-were-building"
                    >
                        <div className="absolute left-0 top-[6px] w-[10px] h-[10px] bg-black rounded-full z-10 transition-transform duration-300 group-hover:-translate-y-1" />
                        <div className="transition-all duration-300 rounded-sm border-[2px] md:border-[3px] border-black bg-white p-6 group-hover:bg-muted cursor-pointer">
                            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 sm:gap-8 mb-3">
                                <h3 className="font-bold font-serif text-base leading-tight">
                                    What We're Building
                                </h3>
                            </div>
                            <p className="text-sm text-gray-600 leading-relaxed font-serif">
                                Foundation models that enable clinical pharmacologists to design
                                drugs that work with the gut, not against it. First: predict who a
                                drug works for. Next: design drugs that work for everyone.
                            </p>
                        </div>
                    </a>
                    <div className="relative mb-6 md:mb-8 pl-6 md:pl-8 group">
                        <div className="absolute left-0 top-[6px] w-[10px] h-[10px] bg-black rounded-full z-10 transition-transform duration-300 group-hover:-translate-y-1" />
                        <div className="transition-all duration-300 rounded-sm p-4 -mx-4 -my-2 group-hover:bg-muted/80 ">
                            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 sm:gap-8 mb-3">
                                <h3 className="font-bold font-serif text-base leading-tight">
                                    Paper: AI-controlled Metagenomics
                                </h3>
                                <span className="text-sm text-gray-500 whitespace-nowrap font-serif">
                                    January 16, 2025
                                </span>
                            </div>
                            <p className="text-sm text-gray-600 leading-relaxed font-serif">
                                High-Throughput Taxonomic Profiling for Clinical Pathogen Detection
                                and Early-Stage Cancer Screening and Type Classification.
                            </p>
                        </div>
                    </div>
                </section>
                <section className="mb-12 md:mb-16">
                    <h2 className="text-lg md:text-xl font-bold mb-4 md:mb-6 font-serif">
                        Team
                    </h2>
                    <div className="flex flex-col sm:flex-row gap-8 md:gap-16 justify-start">
                        <div className="text-left">
                            <img
                                src="https://www.anto.bio/assets/arvid-team-EB4gNHkM.png"
                                alt="Arvid"
                                className="w-full max-w-[256px] sm:w-48 md:w-64 h-auto aspect-square object-cover mb-4"
                            />
                            <p className="text-base font-bold font-serif mb-1">Arvid</p>
                            <p className="text-sm font-serif mb-1">Co-Founder</p>
                            <p className="text-sm font-mono">arvid@anto.life</p>
                        </div>
                        <div className="text-left">
                            <img
                                src="https://www.anto.bio/assets/david-final-CJtiCOjm.png"
                                alt="David"
                                className="w-full max-w-[256px] sm:w-48 md:w-64 h-auto aspect-square object-cover mb-4"
                            />
                            <p className="text-base font-bold font-serif mb-1">David</p>
                            <p className="text-sm font-serif mb-1">Co-Founder</p>
                            <p className="text-sm font-mono">david@anto.life</p>
                        </div>
                    </div>
                    <a
                        className="text-sm md:text-base underline font-serif mt-4 inline-block"
                        href="/team"
                    >
                        Founder Bios
                    </a>
                </section>
                <section className="mb-12 md:mb-16">
                    <h2 className="text-lg md:text-xl font-bold mb-3 md:mb-4 font-serif">
                        Backed by
                    </h2>
                    <p className="text-sm md:text-base leading-relaxed mb-3 md:mb-4 font-serif">
                        Y Combinator • LabCentral • C10 Labs
                    </p>
                    <p className="text-sm md:text-base font-serif">
                        <a
                            href="https://www.linkedin.com/company/anto-biosciences/"
                            className="underline"
                        >
                            LinkedIn
                        </a>
                    </p>
                </section>
            </main>
            <footer className="pt-8 md:pt-12 pb-6 md:pb-8 px-4 md:px-8 max-w-7xl mx-auto mt-12 md:mt-16">
                <div className="border-t-2 border-black pt-8 md:pt-12">
                    <p className="text-xl md:text-2xl font-serif">
                        Anto Biosciences (YC F25)
                    </p>
                </div>
            </footer>
        </div>

    )
}

export default Home