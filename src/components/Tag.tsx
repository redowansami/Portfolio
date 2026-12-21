type TagProps = {
  children: string
  size?: 'sm' | 'md'
}

const sizes = {
  sm: 'px-2.5 py-0.5 text-xs',
  md: 'px-3 py-1 text-sm',
}

/** Pill badge for skills and tech stacks */
export default function Tag({ children, size = 'sm' }: TagProps) {
  return (
    <span className={`inline-block rounded-full border border-border bg-bg font-medium text-fg-muted ${sizes[size]}`}>
      {children}
    </span>
  )
}
