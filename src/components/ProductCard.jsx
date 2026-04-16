const ProductCard = ({ title, subtitle, image }) => {
  return (
    <article className="cursor-pointer rounded-3xl border border-[#efefef] bg-white px-7 py-8 text-center shadow-[0_4px_18px_rgba(0,0,0,0.06)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_12px_32px_rgba(0,0,0,0.13)]">
      <div className="mx-auto flex h-[90px] w-[90px] items-center justify-center rounded-full bg-[#f5f3ea]">
        <img src={image} alt={title} className="h-[62px] w-[62px] rounded-full object-cover" loading="lazy" />
      </div>
      <h3 className="mt-5 text-[17px] font-bold leading-snug tracking-[-0.2px] text-[#1a1a1a]">{title}</h3>
      <p className="mt-1.5 text-[13.5px] font-medium text-[#888]">{subtitle}</p>
    </article>
  );
};

export default ProductCard;
