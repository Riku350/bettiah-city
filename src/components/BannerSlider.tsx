import { motion } from 'framer-motion';

export function BannerSlider() {
  return (
    <section
      aria-label="BETTIAH CITY Official Banner"
      className="w-full bg-[#072D5B]"
    >
      <div className="relative mx-auto aspect-video w-full max-w-[1920px] overflow-hidden bg-[#072D5B]">
        <motion.picture
          initial={{ opacity: 0.92 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="block h-full w-full"
        >
          <source srcSet="/images/brand/bettiah-city-banner.webp" type="image/webp" />
          <img
            src="/images/brand/bettiah-city-banner.jpg"
            alt="BETTIAH CITY – Your District, Our Pride"
            loading="eager"
            decoding="async"
            fetchPriority="high"
            className="h-full w-full object-cover object-center"
          />
        </motion.picture>
      </div>
    </section>
  );
}
