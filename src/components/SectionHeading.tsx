import { useInView } from '../hooks/useInView'
import RevealText from './RevealText'

type SectionHeadingProps = {
  title: string
  align?: 'left' | 'center'
  size?: 'md' | 'lg'
}

const sizes = {
  md: 'text-3xl sm:text-4xl',
  lg: 'max-w-3xl text-4xl sm:text-5xl',
}

/** Section title in mint that animates in the first time it scrolls into view */
export default function SectionHeading({ title, align = 'left', size = 'md' }: SectionHeadingProps) {
  const { ref, inView } = useInView<HTMLHeadingElement>()

  return (
    <h2
      ref={ref}
      data-visible={inView}
      className={`group mb-10 font-bold tracking-tight text-accent ${sizes[size]} ${align === 'center' ? 'mx-auto text-center' : ''}`}
    >
      <RevealText text={title} />
    </h2>
  )
}
