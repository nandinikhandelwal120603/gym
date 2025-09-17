import { useState } from "react"
import { Plus, TrendingUp, Clock, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { DashboardCard } from "@/components/dashboard-card"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { useToast } from "@/hooks/use-toast"

// Mock data for hourly footfall
const hourlyFootfallData = [
  { hour: "6 AM", visits: 12 },
  { hour: "7 AM", visits: 18 },
  { hour: "8 AM", visits: 25 },
  { hour: "9 AM", visits: 15 },
  { hour: "10 AM", visits: 8 },
  { hour: "11 AM", visits: 6 },
  { hour: "12 PM", visits: 10 },
  { hour: "1 PM", visits: 12 },
  { hour: "2 PM", visits: 8 },
  { hour: "3 PM", visits: 14 },
  { hour: "4 PM", visits: 20 },
  { hour: "5 PM", visits: 28 },
  { hour: "6 PM", visits: 45 },
  { hour: "7 PM", visits: 52 },
  { hour: "8 PM", visits: 38 },
  { hour: "9 PM", visits: 22 },
  { hour: "10 PM", visits: 8 }
]

// Mock data for recent footfall entries
const recentEntries = [
  { id: 1, date: "2024-01-15", count: 42, time: "09:30 AM" },
  { id: 2, date: "2024-01-14", count: 38, time: "08:45 AM" },
  { id: 3, date: "2024-01-13", count: 45, time: "09:15 AM" },
  { id: 4, date: "2024-01-12", count: 52, time: "09:00 AM" },
  { id: 5, date: "2024-01-11", count: 48, time: "09:20 AM" }
]

export default function Footfall() {
  const [checkins, setCheckins] = useState("")
  const [entries, setEntries] = useState(recentEntries)
  const { toast } = useToast()

  const handleLogFootfall = () => {
    if (!checkins || isNaN(Number(checkins))) {
      toast({
        title: "Invalid Input",
        description: "Please enter a valid number of check-ins",
        variant: "destructive"
      })
      return
    }

    const newEntry = {
      id: entries.length + 1,
      date: new Date().toISOString().split('T')[0],
      count: Number(checkins),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }

    setEntries([newEntry, ...entries])
    setCheckins("")
    
    toast({
      title: "Footfall Logged",
      description: `Successfully logged ${checkins} check-ins for today`,
    })
  }

  const peakHour = hourlyFootfallData.reduce((prev, current) => 
    (prev.visits > current.visits) ? prev : current
  )

  const totalToday = entries.length > 0 ? entries[0].count : 0
  const weeklyAverage = Math.round(entries.reduce((sum, entry) => sum + entry.count, 0) / entries.length)

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Footfall Tracking</h1>
          <p className="text-muted-foreground mt-1">
            Monitor daily check-ins and peak usage times.
          </p>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <DashboardCard
          title="Today's Check-ins"
          value={totalToday}
          change={totalToday > weeklyAverage ? "+Above average" : "Below average"}
          changeType={totalToday > weeklyAverage ? "positive" : "neutral"}
          icon={<Users className="w-4 h-4" />}
        />
        <DashboardCard
          title="Weekly Average"
          value={weeklyAverage}
          change="Last 5 days"
          changeType="neutral"
          icon={<TrendingUp className="w-4 h-4" />}
        />
        <DashboardCard
          title="Peak Hour"
          value={peakHour.hour}
          change={`${peakHour.visits} visits`}
          changeType="positive"
          icon={<Clock className="w-4 h-4" />}
        />
        <DashboardCard
          title="This Week"
          value={entries.reduce((sum, entry) => sum + entry.count, 0)}
          change="Total check-ins"
          changeType="neutral"
          icon={<Users className="w-4 h-4" />}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Log New Footfall */}
        <Card>
          <CardHeader>
            <CardTitle>Log Today's Footfall</CardTitle>
            <p className="text-sm text-muted-foreground">
              Enter the number of members who checked in today.
            </p>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Check-ins Count</label>
              <Input
                type="number"
                placeholder="Enter number of check-ins"
                value={checkins}
                onChange={(e) => setCheckins(e.target.value)}
                min="0"
              />
            </div>
            <Button 
              onClick={handleLogFootfall}
              className="w-full bg-primary hover:bg-primary/90"
            >
              <Plus className="w-4 h-4 mr-2" />
              Log Footfall
            </Button>
          </CardContent>
        </Card>

        {/* Recent Entries */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Entries</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {entries.slice(0, 5).map((entry) => (
                <div key={entry.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                  <div>
                    <div className="text-sm font-medium">
                      {new Date(entry.date).toLocaleDateString()}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      Logged at {entry.time}
                    </div>
                  </div>
                  <div className="text-lg font-bold text-primary">
                    {entry.count}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Insights */}
        <Card>
          <CardHeader>
            <CardTitle>Insights</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-3 rounded-lg bg-accent/10 border border-accent/20">
              <div className="text-sm font-medium text-accent">Peak Time</div>
              <div className="text-xs text-muted-foreground">
                Most members visit between 6-8 PM
              </div>
            </div>
            <div className="p-3 rounded-lg bg-primary/10 border border-primary/20">
              <div className="text-sm font-medium text-primary">Trend</div>
              <div className="text-xs text-muted-foreground">
                {totalToday > weeklyAverage ? "Above" : "Below"} average attendance today
              </div>
            </div>
            <div className="p-3 rounded-lg bg-muted border">
              <div className="text-sm font-medium">Recommendation</div>
              <div className="text-xs text-muted-foreground">
                Consider special offers during low-traffic hours
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Hourly Peak Analysis Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Peak Hours Analysis</CardTitle>
          <p className="text-sm text-muted-foreground">
            Hourly breakdown of gym usage patterns
          </p>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={hourlyFootfallData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis 
                dataKey="hour" 
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
              />
              <YAxis 
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px"
                }}
              />
              <Bar 
                dataKey="visits" 
                fill="hsl(var(--primary))"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  )
}