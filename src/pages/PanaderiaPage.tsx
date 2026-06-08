import HeroSection from '@/components/common/HeroSection';
import ProductGrid from '@/components/common/ProductGrid';
import BrandCarousel from '@/components/common/BrandCarousel';

export default function PanaderiaPage() {
    return (
        <div className="flex flex-col gap-24 pb-24">
            <HeroSection
                title="PAN"
                subtitle="RECIÉN HORNEADO"
                tag="COLECCIÓN PANADERÍA"
                description="El aroma inconfundible del pan fresco. Recetas tradicionales y masa madre para acompañar tus mejores momentos."
                image="https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=1200"
                accentText="CRUJIENTE"
                accentTextAlt="TRADICIÓN"
            />
            <BrandCarousel />
            <ProductGrid
                title="PANADERÍA ARTESANAL"
                subtitle="Siente el"
                highlight="Aroma"
                categoryDefault="PANADERÍA"
            />
        </div>
    );
}
