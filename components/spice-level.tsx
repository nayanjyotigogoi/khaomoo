import { cn } from '@/lib/utils'
import { Flame } from 'lucide-react'

interface SpiceLevelProps {
  level: 1 | 2 | 3 | 4 | 5
  className?: string
  showLabel?: boolean
}

const labels = ['Mild', 'Mild-Medium', 'Medium', 'Hot', 'Extreme']

export default function SpiceLevel({ level, className, showLabel = false }: SpiceLevelProps) {
  return (
    <div className={cn('flex items-center gap-1', className)}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Flame
          key={i}
          size={12}
          className={cn(
            'transition-colors',
            i < level ? 'text-primary' : 'text-muted-foreground/30'
          )}
          fill={i < level ? 'currentColor' : 'none'}
        />
      ))}
      {showLabel && (
        <span className="text-xs text-muted-foreground ml-1">{labels[level - 1]}</span>
      )}
    </div>
  )
}
