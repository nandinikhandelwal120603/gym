import { useState } from "react"
import { CheckCircle, XCircle, Clock, Mail, RefreshCw, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { useToast } from "@/hooks/use-toast"

// Mock data for payments
const paymentsData = [
  {
    id: 1,
    memberName: "Amit Sharma",
    dueDate: "2024-01-18",
    phone: "+91 9876543210",
    amount: 2500,
    status: "Paid",
    customCycle: 18
  },
  {
    id: 2,
    memberName: "Priya Singh", 
    dueDate: "2024-01-15",
    phone: "+91 9876543211",
    amount: 2000,
    status: "Unpaid",
    customCycle: 15
  },
  {
    id: 3,
    memberName: "Rahul Patel",
    dueDate: "2024-01-20",
    phone: "+91 9876543212", 
    amount: 3000,
    status: "Due Soon",
    customCycle: 20
  },
  {
    id: 4,
    memberName: "Sneha Gupta",
    dueDate: "2024-01-12",
    phone: "+91 9876543213",
    amount: 2500,
    status: "Unpaid",
    customCycle: 12
  },
  {
    id: 5,
    memberName: "Vikram Kumar",
    dueDate: "2024-01-25",
    phone: "+91 9876543214",
    amount: 2200,
    status: "Due Soon",
    customCycle: 25
  }
]

export default function Payments() {
  const [payments, setPayments] = useState(paymentsData)
  const { toast } = useToast()

  const handleStatusChange = (id: number, newStatus: string) => {
    setPayments(prev => prev.map(payment => 
      payment.id === id ? { ...payment, status: newStatus } : payment
    ))
    toast({
      title: "Status Updated",
      description: `Payment status changed to ${newStatus}`,
    })
  }

  const handleSync = () => {
    toast({
      title: "Syncing...",
      description: "Saving latest state to database (Supabase required)",
    })
  }

  const generateEmailSummary = () => {
    const paidToday = payments.filter(p => p.status === "Paid").length
    const totalCollected = payments
      .filter(p => p.status === "Paid")
      .reduce((sum, p) => sum + p.amount, 0)
    const unpaidMembers = payments.filter(p => p.status === "Unpaid")

    const summary = `
📊 DAILY PAYMENT SUMMARY

✅ Payments Collected Today: ${paidToday}
💰 Total Amount Collected: ₹${totalCollected.toLocaleString()}
⏳ Pending Payments: ${unpaidMembers.length}

📱 PENDING MEMBERS:
${unpaidMembers.map(p => `${p.memberName} - ${p.phone} - ₹${p.amount}`).join('\n')}

📝 REMINDER MESSAGES (Ready to Copy):
${unpaidMembers.map(p => 
  `Hi ${p.memberName}, your gym membership payment of ₹${p.amount} was due on ${new Date(p.dueDate).toLocaleDateString()}. Please pay at your earliest convenience. Thank you! - GymFlow`
).join('\n\n')}
    `

    navigator.clipboard.writeText(summary)
    toast({
      title: "Summary Copied!",
      description: "Email summary and reminder messages copied to clipboard",
    })
  }

  const getStatusBadge = (status: string) => {
    const variants = {
      Paid: { variant: "default", icon: CheckCircle },
      Unpaid: { variant: "destructive", icon: XCircle }, 
      "Due Soon": { variant: "secondary", icon: Clock }
    }
    const config = variants[status as keyof typeof variants]
    const Icon = config.icon
    
    return (
      <Badge variant={config.variant as any} className="flex items-center gap-1">
        <Icon className="w-3 h-3" />
        {status}
      </Badge>
    )
  }

  const getActionButtons = (payment: any) => {
    if (payment.status === "Paid") {
      return (
        <Button
          variant="outline"
          size="sm"
          onClick={() => handleStatusChange(payment.id, "Unpaid")}
        >
          Mark Unpaid
        </Button>
      )
    }
    return (
      <Button
        variant="default"
        size="sm"
        onClick={() => handleStatusChange(payment.id, "Paid")}
        className="bg-accent hover:bg-accent/90"
      >
        Mark Paid
      </Button>
    )
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Payments</h1>
          <p className="text-muted-foreground mt-1">
            Track and manage member payment cycles.
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleSync}>
            <RefreshCw className="w-4 h-4 mr-2" />
            Sync to Database
          </Button>
          <Button onClick={generateEmailSummary} className="bg-primary hover:bg-primary/90">
            <Mail className="w-4 h-4 mr-2" />
            Generate Summary
          </Button>
        </div>
      </div>

      {/* Payment Stats */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Paid Today</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-accent">
              {payments.filter(p => p.status === "Paid").length}
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Collected</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-accent">
              ₹{payments.filter(p => p.status === "Paid").reduce((sum, p) => sum + p.amount, 0).toLocaleString()}
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Pending Payments</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-destructive">
              {payments.filter(p => p.status === "Unpaid").length}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Payments Table */}
      <Card>
        <CardHeader>
          <CardTitle>Payment Tracking</CardTitle>
          <p className="text-sm text-muted-foreground">
            Each member has a custom payment cycle. Click buttons to update payment status.
          </p>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Member</TableHead>
                  <TableHead>Due Date</TableHead>
                  <TableHead>Phone</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Payment Cycle</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {payments.map((payment) => (
                  <TableRow key={payment.id}>
                    <TableCell className="font-medium">{payment.memberName}</TableCell>
                    <TableCell>{new Date(payment.dueDate).toLocaleDateString()}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Phone className="w-3 h-3 text-muted-foreground" />
                        {payment.phone}
                      </div>
                    </TableCell>
                    <TableCell className="font-medium">₹{payment.amount.toLocaleString()}</TableCell>
                    <TableCell>
                      <Badge variant="outline">
                        {payment.customCycle}th of month
                      </Badge>
                    </TableCell>
                    <TableCell>{getStatusBadge(payment.status)}</TableCell>
                    <TableCell className="text-right">
                      {getActionButtons(payment)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}