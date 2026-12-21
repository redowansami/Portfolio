import type { FloatingIcon } from '../data/heroIcons'

type FloatingIconsProps = {
  icons: FloatingIcon[]
}

/** Decorative, low-opacity tech logos that drift slowly behind content */
export default function FloatingIcons({ icons }: FloatingIconsProps) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {icons.map(({ icon: Icon, label, top, left, size, duration, delay, desktopOnly }) => (
        <span
          key={label}
          className={`absolute animate-float text-accent-2 opacity-[0.3] motion-reduce:animate-none ${desktopOnly ? 'hidden md:block' : ''}`}
          style={{
            top: `${top}%`,
            left: `${left}%`,
            animationDuration: `${duration}s`,
            animationDelay: `${delay}s`,
          }}
        >
          <Icon style={{ width: size, height: size }} />
        </span>
      ))}
    </div>
  )
}
