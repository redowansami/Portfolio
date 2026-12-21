type HeroArtProps = {
  src: string
  alt: string
}

/**
 * Full-height desk scene on the right side of the Hero, for tablets and up.
 * Anchored toward the right so your face stays in view as the window narrows.
 */
export default function HeroArt({ src, alt }: HeroArtProps) {
  return (
    <div className="hero-art-fade pointer-events-none absolute inset-y-0 right-0 hidden w-1/2 md:block lg:w-[58%] xl:w-[55%]">
      <img src={src} alt={alt} loading="lazy" className="h-full w-full object-cover object-[80%_center]" />
    </div>
  )
}
