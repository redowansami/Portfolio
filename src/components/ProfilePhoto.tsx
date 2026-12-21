type ProfilePhotoProps = {
  src: string
  alt: string
}

export default function ProfilePhoto({ src, alt }: ProfilePhotoProps) {
  return (
    <div className="relative w-40 lg:mx-auto lg:w-full lg:max-w-md">
      {/* Cool emerald/teal glow behind the frame, so the blue shirt sits naturally on the green canvas */}
      <div
        aria-hidden="true"
        className="absolute -inset-3 rounded-[2.5rem] bg-[radial-gradient(60%_60%_at_50%_45%,rgba(52,211,153,0.22),rgba(45,212,191,0.08)_55%,transparent_75%)] blur-2xl lg:-inset-8"
      />
      {/* Frame: faint white border, a soft spotlight behind the head, and a top inner highlight.
          No padding, so the portrait's bottom edge meets the frame's bottom border exactly. */}
      <div className="relative aspect-square overflow-hidden rounded-xl border border-white/8 bg-[radial-gradient(75%_65%_at_50%_30%,#22392f,#18231c_60%,#121a15)] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] lg:rounded-2xl">
        <img src={src} alt={alt} loading="lazy" className="block h-full w-full object-cover object-bottom" />
      </div>
    </div>
  )
}
