
function Teams() {
    return (
        <div className="min-h-screen bg-background font-serif">
            <main className="px-4 md:px-8 max-w-7xl mx-auto pb-8">
                <section className="mb-12 md:mb-16 pt-4 md:pt-8">
                    <div className="mb-12 md:mb-16 max-w-3xl">
                        <p className="text-sm md:text-base leading-relaxed font-serif mb-4">
                            Arvid — Broad Institute of MIT and Harvard, ETH Zurich.
                            Nature-published researcher who pioneered microbiome sparsification.
                            Built the methods that make noisy microbial data tractable.
                        </p>
                        <p className="text-sm md:text-base leading-relaxed font-serif">
                            David — ex-ETH Zurich, J&amp;J, BWH, Harvard Med, Gastroenterology.
                            Struggled with current drug digestion models firsthand. Knows where
                            current workflows break and how to fix them.
                        </p>
                    </div>
                    <div className="flex flex-col lg:flex-row gap-12 md:gap-12 mb-12 md:mb-16">
                        <div className="flex-shrink-0 mx-auto lg:mx-0">
                            <img
                                src="https://www.anto.bio/assets/arvid-team-EB4gNHkM.png"
                                alt="Arvid"
                                className="w-48 h-48 md:w-64 md:h-64 object-cover"
                            />
                        </div>
                        <div className="flex-1">
                            <h2 className="text-xl font-bold mb-1 font-serif">Arvid</h2>
                            <p className="text-sm mb-4 font-serif text-muted-foreground">
                                Co-founder
                            </p>
                            <div className="space-y-4 text-base leading-relaxed font-serif">
                                <p>
                                    Nature-published researcher. Broad Institute of MIT and Harvard.
                                    ETH Zurich.
                                </p>
                                <p>
                                    Pioneered computational sparsification: train systems to ignore
                                    99.9% of noise, focus on signal. Built GenStore, MegIS,
                                    MetaTrinity. 10-100× performance gains through hardware/software
                                    co-design.
                                </p>
                                <p>
                                    Second-time founder. Previously: NextGuide (AI for the visually
                                    impaired).
                                </p>
                                <p>
                                    ISCA, ASPLOS, NeurIPS, Nature. Swiss Study Foundation fellow (top
                                    0.3%). Teaches Clinical Genomics at ETH Zürich. CERN, Cambridge,
                                    IBM Research.
                                </p>
                            </div>
                            <div className="mt-6 mb-4 text-sm font-serif">
                                <a
                                    href="https://www.linkedin.com/in/arvid-gollwitzer"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="underline mr-4"
                                >
                                    LinkedIn
                                </a>
                                <a
                                    href="https://x.com/arvidgollwitzer"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="underline mr-4"
                                >
                                    X/Twitter
                                </a>
                                <a
                                    href="https://www.arvidgollwitzer.com/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="underline"
                                >
                                    Website
                                </a>
                            </div>
                            <p className="text-sm font-mono">arvid@anto.bio</p>
                        </div>
                    </div>
                    <div className="border-t border-dashed border-gray-300 my-12 md:my-16 lg:hidden" />
                    <div className="flex flex-col lg:flex-row gap-6 md:gap-12">
                        <div className="flex-shrink-0 mx-auto lg:mx-0">
                            <img
                                src="https://www.anto.bio/assets/david-team-F9YHtJhu.png"
                                alt="David"
                                className="w-48 h-48 md:w-64 md:h-64 object-cover"
                            />
                        </div>
                        <div className="flex-1">
                            <h2 className="text-xl font-bold mb-1 font-serif">David</h2>
                            <p className="text-sm mb-4 font-serif text-muted-foreground">
                                Co-founder
                            </p>
                            <div className="space-y-4 text-base leading-relaxed font-serif">
                                <p>
                                    Researcher at Brigham and Women's Hospital, Harvard Medical
                                    School. Built in-vitro gut models.
                                </p>
                                <p>
                                    Second-time founder. Previously: AI for pharmacokinetics (ETH
                                    Zürich). Data science at Johnson &amp; Johnson.
                                </p>
                                <p>
                                    Saw firsthand how broken drug-microbiome testing is. Translates
                                    bench science to computational models.
                                </p>
                            </div>
                            <div className="mt-6 mb-4 text-sm font-serif">
                                <a
                                    href="https://www.linkedin.com/in/daviddegruijl/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="underline"
                                >
                                    LinkedIn
                                </a>
                            </div>
                            <p className="text-sm font-mono">david@anto.bio</p>
                        </div>
                    </div>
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

export default Teams