type ProfilePhotoProps = {
  src: string
  alt: string
  className?: string
}

/** Circular framed portrait, used in the mobile Hero */
export default function ProfilePhoto({ src, alt, className = '' }: ProfilePhotoProps) {
  return (
    <div className={`relative mx-auto size-40 ${className}`}>
      {/* Cool emerald/teal glow behind the frame, so the blue shirt sits naturally on the green canvas */}
      <div
        aria-hidden="true"
        className="absolute -inset-3 rounded-full bg-[radial-gradient(closest-side,rgba(52,211,153,0.22),rgba(45,212,191,0.08)_60%,transparent)] blur-xl"
      />
      {/* Frame: faint white border and a soft spotlight behind the head */}
      <div className="relative size-full overflow-hidden rounded-full border border-white/8 bg-[radial-gradient(75%_65%_at_50%_30%,#22392f,#18231c_60%,#121a15)] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
        <img src={src} alt={alt} loading="lazy" className="block size-full object-cover object-top" />
      </div>
    </div>
  )
}
