import { useState } from "react"
import { BarChart3, Users, CreditCard, UserCheck, LayoutDashboard, Menu, X } from "lucide-react"
import { NavLink, useLocation } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const menuItems = [
  {
    title: "Dashboard",
    url: "/",
    icon: LayoutDashboard,
  },
  {
    title: "Members",
    url: "/members",
    icon: Users,
  },
  {
    title: "Payments", 
    url: "/payments",
    icon: CreditCard,
  },
  {
    title: "Footfall",
    url: "/footfall",
    icon: UserCheck,
  },
  {
    title: "Reports",
    url: "/reports",
    icon: BarChart3,
    disabled: true,
  },
]

export function GymSidebar() {
  const [collapsed, setCollapsed] = useState(false)
  const location = useLocation()

  const isActive = (url: string) => {
    if (url === "/" && location.pathname === "/") return true
    if (url !== "/" && location.pathname.startsWith(url)) return true
    return false
  }

  return (
    <div className={cn(
      "bg-card border-r border-border transition-all duration-300 flex flex-col",
      collapsed ? "w-16" : "w-64"
    )}>
      {/* Header */}
      <div className="p-4 border-b border-border flex items-center justify-between">
        {!collapsed && (
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
              <BarChart3 className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="font-bold text-lg">GymFlow</h1>
              <p className="text-xs text-muted-foreground">Management</p>
            </div>
          </div>
        )}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setCollapsed(!collapsed)}
          className="h-8 w-8 p-0"
        >
          {collapsed ? <Menu className="w-4 h-4" /> : <X className="w-4 h-4" />}
        </Button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4">
        <div className="space-y-2">
          {menuItems.map((item) => (
            <NavLink
              key={item.title}
              to={item.url}
              className={({ isActive: navIsActive }) =>
                cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200",
                  "hover:bg-secondary/50",
                  isActive(item.url) && "bg-primary text-primary-foreground shadow-md",
                  item.disabled && "opacity-50 cursor-not-allowed pointer-events-none",
                  collapsed && "justify-center"
                )
              }
            >
              <item.icon className={cn("w-5 h-5 flex-shrink-0")} />
              {!collapsed && (
                <span className="font-medium">{item.title}</span>
              )}
            </NavLink>
          ))}
        </div>
      </nav>

      {/* Footer */}
      {!collapsed && (
        <div className="p-4 border-t border-border">
          <div className="text-xs text-muted-foreground">
            <p>Gym Management v1.0</p>
            <p className="mt-1">Real-time sync ready</p>
          </div>
        </div>
      )}
    </div>
  )
}