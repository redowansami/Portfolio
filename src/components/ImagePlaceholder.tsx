/** Mock browser window shown until a real project screenshot is added */
export default function ImagePlaceholder({ title }: { title: string }) {
  return (
    <div aria-hidden="true" className="flex aspect-video flex-col bg-bg p-4">
      <div className="flex flex-1 flex-col overflow-hidden rounded-lg border border-border">
        <div className="flex gap-1.5 border-b border-border bg-surface px-3 py-2">
          <span className="size-2.5 rounded-full bg-border" />
          <span className="size-2.5 rounded-full bg-border" />
          <span className="size-2.5 rounded-full bg-border" />
        </div>
        <div className="grid flex-1 place-items-center bg-gradient-to-br from-surface to-bg">
          <span className="font-heading text-2xl font-bold text-accent/80">{title}</span>
        </div>
      </div>
    </div>
  )
}
