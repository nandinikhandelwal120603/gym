import { ReactNode } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"

/**
 * Props interface for the DashboardCard component
 * Used to display key metrics and statistics on the gym dashboard
 */
interface DashboardCardProps {
  /** The title/label for the metric being displayed */
  title: string
  /** The main value/number to display prominently */
  value: string | number
  /** Optional change indicator text (e.g., "+12 this month") */
  change?: string
  /** Visual styling for the change indicator */
  changeType?: "positive" | "negative" | "neutral"
  /** Optional icon to display in the card header */
  icon?: ReactNode
  /** Additional CSS classes for custom styling */
  className?: string
  /** Optional click handler to make the card interactive */
  onClick?: () => void
  /** Whether the card should appear clickable */
  clickable?: boolean
}

/**
 * DashboardCard Component
 * 
 * A reusable card component for displaying key gym metrics and statistics.
 * Features hover effects, optional click handlers, and visual change indicators.
 * 
 * @param title - The metric label
 * @param value - The main value to display
 * @param change - Optional change indicator text
 * @param changeType - Visual styling for change (positive/negative/neutral)
 * @param icon - Optional icon for visual context
 * @param className - Additional CSS classes
 * @param onClick - Optional click handler for interactive cards
 * @param clickable - Whether to show cursor pointer and enhanced hover effects
 */
export function DashboardCard({
  title,
  value,
  change,
  changeType = "neutral",
  icon,
  className,
  onClick,
  clickable = false
}: DashboardCardProps) {
  return (
    <Card 
      className={cn(
        "transition-all duration-200 hover:shadow-hover",
        clickable && "cursor-pointer hover:scale-[1.02] hover:border-primary/50",
        className
      )}
      onClick={onClick}
    >
      {/* Card Header - Contains title and icon */}
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        {icon && (
          <div className="text-muted-foreground">
            {icon}
          </div>
        )}
      </CardHeader>
      
      {/* Card Content - Main value and change indicator */}
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        {change && (
          <p className={cn(
            "text-xs mt-1",
            changeType === "positive" && "text-accent",
            changeType === "negative" && "text-destructive", 
            changeType === "neutral" && "text-muted-foreground"
          )}>
            {change}
          </p>
        )}
      </CardContent>
    </Card>
  )
}