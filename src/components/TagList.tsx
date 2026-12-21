import Tag from './Tag'

type TagListProps = {
  tags: string[]
  size?: 'sm' | 'md'
  className?: string
}

export default function TagList({ tags, size, className = '' }: TagListProps) {
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {tags.map((tag) => (
        <li key={tag}>
          <Tag size={size}>{tag}</Tag>
        </li>
      ))}
    </ul>
  )
}
