import HeroSection from '@/components/common/HeroSection';
import ProductGrid from '@/components/common/ProductGrid';
import BrandCarousel from '@/components/common/BrandCarousel';

export default function PostresPage() {
    return (
        <div className="flex flex-col gap-24 pb-24">
            <HeroSection
                title="DULCES"
                subtitle="MOMENTOS"
                tag="COLECCIÓN POSTRES"
                description="Pequeñas delicias que alegran el día. Disfruta de nuestra variedad de postres artesanales hechos con amor y dedicación."
                image="https://images.unsplash.com/photo-1550617931-e17a7b70dce2?auto=format&fit=crop&q=80&w=1200"
                accentText="DELICIA"
                accentTextAlt="TENTACIÓN"
            />
            <BrandCarousel />
            <ProductGrid
                title="NUESTROS POSTRES"
                subtitle="Elige tu"
                highlight="Favorito"
                categoryDefault="POSTRES"
            />
        </div>
    );
}
