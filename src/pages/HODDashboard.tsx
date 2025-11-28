import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { LogOut, Users, CheckCircle, XCircle, Eye, TrendingUp, Calendar } from "lucide-react";
import { useNavigate } from "react-router-dom";

// Mock data for demonstration
const mockPendingRequests = [
  {
    id: 1,
    studentName: "John Doe",
    rollNo: "CS001",
    leaveType: "Medical",
    startDate: "2024-01-20",
    endDate: "2024-01-22",
    reason: "Fever and medical consultation",
    tutorName: "Dr. Smith",
    classAdvisor: "Prof. Johnson",
    attendancePercentage: 85,
    status: "pending"
  },
  {
    id: 2,
    studentName: "Jane Smith", 
    rollNo: "CS002",
    leaveType: "General",
    startDate: "2024-01-25",
    endDate: "2024-01-25",
    reason: "Family function attendance",
    tutorName: "Dr. Brown",
    classAdvisor: "Prof. Davis",
    attendancePercentage: 92,
    status: "pending"
  },
  {
    id: 3,
    studentName: "Mike Johnson",
    rollNo: "CS003", 
    leaveType: "Emergency",
    startDate: "2024-01-18",
    endDate: "2024-01-19",
    reason: "Family emergency situation",
    tutorName: "Dr. Wilson",
    classAdvisor: "Prof. Miller",
    attendancePercentage: 78,
    status: "pending"
  }
];

export default function HODDashboard() {
  const navigate = useNavigate();
  const [selectedStudent, setSelectedStudent] = useState<any>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [requests, setRequests] = useState(mockPendingRequests);

  const handleViewDetails = (student: any) => {
    setSelectedStudent(student);
    setDialogOpen(true);
  };

  const handleApproval = (id: number, action: "approve" | "decline") => {
    setRequests(prev => prev.filter(req => req.id !== id));
    setDialogOpen(false);
    // In real app, this would make an API call
  };

  const handleLogout = () => {
    navigate("/");
  };

  const stats = {
    totalPending: requests.length,
    totalApproved: 12,
    totalDeclined: 3,
    averageAttendance: 85.2
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted/30">
      {/* Header */}
      <header className="bg-card/95 backdrop-blur-sm border-b shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gradient-to-br from-primary to-primary-hover rounded-lg flex items-center justify-center">
                <Users className="h-5 w-5 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-lg font-semibold text-foreground">HOD Dashboard</h1>
                <p className="text-sm text-muted-foreground">Head of Department Portal</p>
              </div>
            </div>
            <Button onClick={handleLogout} variant="outline" size="sm" className="gap-2">
              <LogOut className="h-4 w-4" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="shadow-lg border-0 bg-card/95">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Pending Requests</p>
                  <p className="text-2xl font-bold text-warning">{stats.totalPending}</p>
                </div>
                <Calendar className="h-8 w-8 text-warning" />
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-lg border-0 bg-card/95">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Approved</p>
                  <p className="text-2xl font-bold text-success">{stats.totalApproved}</p>
                </div>
                <CheckCircle className="h-8 w-8 text-success" />
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-lg border-0 bg-card/95">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Declined</p>
                  <p className="text-2xl font-bold text-destructive">{stats.totalDeclined}</p>
                </div>
                <XCircle className="h-8 w-8 text-destructive" />
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-lg border-0 bg-card/95">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Avg Attendance</p>
                  <p className="text-2xl font-bold text-primary">{stats.averageAttendance}%</p>
                </div>
                <TrendingUp className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Pending Requests Table */}
        <Card className="shadow-lg border-0 bg-card/95">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-primary" />
              Pending Leave Requests
            </CardTitle>
            <CardDescription>Review and approve student leave applications</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Student Details</TableHead>
                  <TableHead>Leave Type</TableHead>
                  <TableHead>Dates</TableHead>
                  <TableHead>Reason</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {requests.map((request) => (
                  <TableRow key={request.id}>
                    <TableCell>
                      <div>
                        <p className="font-medium">{request.studentName}</p>
                        <p className="text-sm text-muted-foreground">{request.rollNo}</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary">{request.leaveType}</Badge>
                    </TableCell>
                    <TableCell className="text-sm">
                      {request.startDate}
                      {request.startDate !== request.endDate && ` to ${request.endDate}`}
                    </TableCell>
                    <TableCell className="max-w-xs truncate">{request.reason}</TableCell>
                    <TableCell>
                      <Badge variant="pending">Pending</Badge>
                    </TableCell>
                    <TableCell>
                      <Button
                        onClick={() => handleViewDetails(request)}
                        variant="outline"
                        size="sm"
                        className="gap-2"
                      >
                        <Eye className="h-4 w-4" />
                        View Details
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Student Details Dialog */}
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Student Leave Request</DialogTitle>
              <DialogDescription>Review student details and take action</DialogDescription>
            </DialogHeader>
            {selectedStudent && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Student Name</p>
                    <p className="text-sm">{selectedStudent.studentName}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Roll Number</p>
                    <p className="text-sm">{selectedStudent.rollNo}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Tutor</p>
                    <p className="text-sm">{selectedStudent.tutorName}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Class Advisor</p>
                    <p className="text-sm">{selectedStudent.classAdvisor}</p>
                  </div>
                  <div className="col-span-2">
                    <p className="text-sm font-medium text-muted-foreground">Attendance Percentage</p>
                    <div className="flex items-center gap-2">
                      <p className="text-sm">{selectedStudent.attendancePercentage}%</p>
                      <div className="flex-1 bg-muted rounded-full h-2">
                        <div 
                          className="h-2 rounded-full bg-gradient-to-r from-primary to-primary-hover"
                          style={{ width: `${selectedStudent.attendancePercentage}%` }}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="col-span-2">
                    <p className="text-sm font-medium text-muted-foreground">Leave Reason</p>
                    <p className="text-sm bg-muted p-2 rounded">{selectedStudent.reason}</p>
                  </div>
                </div>
                <div className="flex gap-2 pt-4">
                  <Button 
                    onClick={() => handleApproval(selectedStudent.id, "approve")}
                    className="flex-1 bg-success hover:bg-success/90"
                  >
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Approve
                  </Button>
                  <Button 
                    onClick={() => handleApproval(selectedStudent.id, "decline")}
                    variant="destructive"
                    className="flex-1"
                  >
                    <XCircle className="h-4 w-4 mr-2" />
                    Decline
                  </Button>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}