import { useState } from "react"
import { Users, CreditCard, Clock, TrendingUp, Calendar } from "lucide-react"
import { DashboardCard } from "@/components/dashboard-card"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

/**
 * Mock data for the weekly footfall chart
 * In a real application, this would come from a database
 * Shows daily visitor counts for trend analysis
 */
const weeklyFootfallData = [
  { day: "Mon", visits: 24 },
  { day: "Tue", visits: 38 },
  { day: "Wed", visits: 45 },
  { day: "Thu", visits: 52 },
  { day: "Fri", visits: 48 },
  { day: "Sat", visits: 65 },
  { day: "Sun", visits: 42 }
]

/**
 * Mock data for members with payments due today
 * In a real application, this would be fetched from Firebase/Supabase
 * Each member has payment cycles (due on specific dates each month)
 */
const dueToday = [
  {
    id: 1,
    name: "Rahul Sharma",
    phone: "+91 9876543210",
    dueDate: new Date().toLocaleDateString(),
    amount: "₹2,500",
    membershipType: "Premium"
  },
  {
    id: 2, 
    name: "Priya Patel",
    phone: "+91 9876543211",
    dueDate: new Date().toLocaleDateString(),
    amount: "₹1,800",
    membershipType: "Standard"
  },
  {
    id: 3,
    name: "Amit Kumar", 
    phone: "+91 9876543212",
    dueDate: new Date().toLocaleDateString(),
    amount: "₹3,200",
    membershipType: "Premium Plus"
  },
  {
    id: 4,
    name: "Sneha Reddy",
    phone: "+91 9876543213", 
    dueDate: new Date().toLocaleDateString(),
    amount: "₹2,000",
    membershipType: "Standard"
  }
]

/**
 * Dashboard Component - Main gym management overview page
 * 
 * Features:
 * - Key metrics cards (Active Members, Payments, Due Today, Footfall)
 * - Interactive "Due Today" card that opens a detailed member list
 * - Weekly footfall trend chart using Recharts
 * - Quick stats sidebar with key performance indicators
 * 
 * In a production app, all data would be fetched from Firebase/Supabase
 * with real-time updates and user authentication
 */
export default function Dashboard() {
  // State for controlling the Due Today modal visibility
  const [isDueTodayModalOpen, setIsDueTodayModalOpen] = useState(false)

  /**
   * Handler to open the Due Today members modal
   * This shows detailed information about members with payments due today
   */
  const handleDueTodayClick = () => {
    setIsDueTodayModalOpen(true)
  }

  return (
    <div className="p-6 space-y-6">
      {/* Dashboard Header - Welcome message and last updated timestamp */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Welcome back! Here's your gym overview.
          </p>
        </div>
        <div className="text-sm text-muted-foreground">
          Last updated: {new Date().toLocaleTimeString()}
        </div>
      </div>

      {/* Key Metrics Cards - Interactive dashboard overview */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
        {/* Active Members - Total current gym membership count */}
        <DashboardCard
          title="Active Members"
          value={156}
          change="+12 this month"
          changeType="positive"
          icon={<Users className="w-4 h-4" />}
        />
        
        {/* Monthly Payments Collected - Revenue tracking */}
        <DashboardCard
          title="Payments Collected"
          value="₹45,600"
          change="+8% from last month"
          changeType="positive"
          icon={<CreditCard className="w-4 h-4" />}
        />
        
        {/* Weekly Pending Payments - Members with overdue payments */}
        <DashboardCard
          title="Pending Payments"
          value={23}
          change="Due this week"
          changeType="neutral"
          icon={<Clock className="w-4 h-4" />}
        />
        
        {/* Due Today - INTERACTIVE CARD - Shows members with payments due today */}
        <DashboardCard
          title="Due Today"
          value={dueToday.length}
          change="Click to view details"
          changeType="neutral"
          icon={<Calendar className="w-4 h-4" />}
          onClick={handleDueTodayClick}
          clickable={true}
          className="border-2 border-dashed border-primary/30"
        />
        
        {/* Daily Footfall - Today's gym visitor count */}
        <DashboardCard
          title="Today's Footfall"
          value={42}
          change="+5 vs yesterday"
          changeType="positive"
          icon={<TrendingUp className="w-4 h-4" />}
        />
      </div>

      {/* Analytics and Charts Section */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Weekly Footfall Trend Chart - Recharts Line Chart */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Weekly Footfall Trend</CardTitle>
            <p className="text-sm text-muted-foreground">
              Visitor count for the past 7 days
            </p>
          </CardHeader>
          <CardContent>
            {/* Responsive chart container for mobile/desktop compatibility */}
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={weeklyFootfallData}>
                {/* Chart grid with theme-aware colors */}
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                
                {/* X-axis showing days of the week */}
                <XAxis 
                  dataKey="day" 
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                />
                
                {/* Y-axis showing visit counts */}
                <YAxis 
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                />
                
                {/* Interactive tooltip with theme styling */}
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px"
                  }}
                />
                
                {/* Main trend line with primary theme color */}
                <Line 
                  type="monotone" 
                  dataKey="visits" 
                  stroke="hsl(var(--primary))" 
                  strokeWidth={3}
                  dot={{ fill: "hsl(var(--primary))", strokeWidth: 2, r: 4 }}
                  activeDot={{ r: 6, stroke: "hsl(var(--primary))", strokeWidth: 2 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Quick Performance Indicators Sidebar */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Stats</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Peak usage hours for gym planning */}
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Peak Hours</span>
              <span className="text-sm font-medium">6-8 PM</span>
            </div>
            
            {/* Average daily footfall metric */}
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Avg Daily Visits</span>
              <span className="text-sm font-medium">45</span>
            </div>
            
            {/* Monthly revenue with accent color for financial metrics */}
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Monthly Revenue</span>
              <span className="text-sm font-medium text-accent">₹1,23,400</span>
            </div>
            
            {/* Member retention rate - key business metric */}
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Member Retention</span>
              <span className="text-sm font-medium text-accent">92%</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Due Today Modal - Shows detailed list of members with payments due */}
      <Dialog open={isDueTodayModalOpen} onOpenChange={setIsDueTodayModalOpen}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-primary" />
              Payments Due Today ({dueToday.length} members)
            </DialogTitle>
          </DialogHeader>
          
          {/* Member list with payment details */}
          <div className="space-y-4 mt-4">
            {dueToday.map((member) => (
              <Card key={member.id} className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    {/* Member name and membership type */}
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="font-semibold">{member.name}</h3>
                      <Badge variant="outline" className="text-xs">
                        {member.membershipType}
                      </Badge>
                    </div>
                    
                    {/* Contact information */}
                    <div className="text-sm text-muted-foreground space-y-1">
                      <p className="flex items-center gap-2">
                        📞 {member.phone}
                      </p>
                      <p className="flex items-center gap-2">
                        📅 Due: {member.dueDate}
                      </p>
                    </div>
                  </div>
                  
                  {/* Payment amount */}
                  <div className="text-right">
                    <p className="text-lg font-bold text-primary">{member.amount}</p>
                    <p className="text-xs text-muted-foreground">Due Amount</p>
                  </div>
                </div>
              </Card>
            ))}
            
            {/* Summary information */}
            <Card className="p-4 bg-muted/50">
              <div className="text-center">
                <p className="text-sm text-muted-foreground">
                  Total Due Today: <span className="font-bold text-primary">
                    ₹{dueToday.reduce((sum, member) => 
                      sum + parseInt(member.amount.replace('₹', '').replace(',', '')), 0
                    ).toLocaleString()}
                  </span>
                </p>
              </div>
            </Card>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}