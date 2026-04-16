import { useEffect, useState } from 'react';
import ProductCard from './ProductCard';
import { CategoryCardSkeleton } from './ProductLoadingSkeletons';
import { getPopularFoodCategories } from '../service/product.service';
import '../styles.responsive/ProductSection.css';

const ProductSection = () => {
  const [categories, setCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const loadCategories = async () => {
      try {
        const data = await getPopularFoodCategories(5);
        if (isMounted) {
          setCategories(data);
        }
      } catch {
        if (isMounted) {
          setCategories([]);
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    loadCategories();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <section className="product-section bg-[#f5f5f5] py-16 lg:py-24">
      <div className="product-section__container mx-auto max-w-300 px-4 lg:px-8">
        <p className="product-section__eyebrow text-center text-[11px] font-bold uppercase tracking-[0.35em] text-[#d05050]">Customer Favorites</p>
        <h2 className="product-section__title mt-3 text-center text-[38px] font-extrabold leading-tight tracking-[-0.5px] text-[#111111] lg:text-[48px]">Popular Catagories</h2>

        <div className="product-section__grid mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {isLoading
            ? Array.from({ length: 5 }).map((_, index) => (
              <CategoryCardSkeleton key={index} />
            ))
            : categories.map((item) => (
              <ProductCard key={item.id} title={item.title} subtitle={item.subtitle} image={item.image} />
            ))}
        </div>
      </div>
    </section>
  );
};

export default ProductSection;
