import type { AnchorHTMLAttributes } from 'react'

type ButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: 'primary' | 'outline'
  size?: 'sm' | 'md'
}

const variants = {
  primary: 'bg-accent text-bg hover:bg-accent-2',
  outline: 'border border-border text-fg hover:border-accent hover:text-accent',
}

const sizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-sm',
}

export default function Button({ variant = 'primary', size = 'md', className = '', ...props }: ButtonProps) {
  return (
    <a
      className={`inline-flex items-center gap-2 rounded-full font-semibold transition-colors outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    />
  )
}
