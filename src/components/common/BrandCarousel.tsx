

const BRANDS = [
    "100% ARTESANAL",
    "INGREDIENTES PREMIUM",
    "RECETAS ORIGINALES",
    "HECHO CON AMOR"
];

export default function BrandCarousel() {
    return (
        <section className="py-12 border-y border-white/5 bg-[#080808]">
            <div className="container mx-auto px-4">
                <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16">
                    {BRANDS.map((text, i) => (
                        <div key={i} className="flex items-center justify-center opacity-50 hover:opacity-100 hover:text-primary transition-all duration-500 cursor-default">
                            <span className="text-xl md:text-2xl font-display font-black tracking-widest uppercase">{text}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
