import { Sun, MoonStar, Monitor } from "lucide-react"

const options = [
  {
    value: "system",
    label: "System",
    Icon: Monitor,
    active:
      "in-data-[theme-choice=system]:bg-primary in-data-[theme-choice=system]:text-white",
  },
  {
    value: "light",
    label: "Light",
    Icon: Sun,
    active:
      "in-data-[theme-choice=light]:bg-primary in-data-[theme-choice=light]:text-white",
  },
  {
    value: "dark",
    label: "Dark",
    Icon: MoonStar,
    active:
      "in-data-[theme-choice=dark]:bg-primary in-data-[theme-choice=dark]:text-white",
  },
]

export function ModeToggle() {
  return (
    <div className="flex gap-1 rounded-md border bg-accent p-1">
      {options.map(({ value, label, Icon, active }) => (
        <button
          key={value}
          data-theme={value}
          aria-label={label}
          className={`rounded p-1.5 text-muted-foreground transition-colors ${active}`}
        >
          <Icon size={14} />
        </button>
      ))}
    </div>
  )
}
