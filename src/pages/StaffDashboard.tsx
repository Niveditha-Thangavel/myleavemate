import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { LogOut, UserCheck, CheckCircle, XCircle, Eye, Clock, Users } from "lucide-react";
import { useNavigate } from "react-router-dom";

// Mock data for demonstration
const mockTutorRequests = [
  {
    id: 1,
    studentName: "Alice Johnson",
    rollNo: "CS101",
    leaveType: "Medical",
    startDate: "2024-01-20",
    endDate: "2024-01-21",
    reason: "Doctor appointment",
    status: "pending"
  },
  {
    id: 2,
    studentName: "Bob Wilson",
    rollNo: "CS102",
    leaveType: "General",
    startDate: "2024-01-23",
    endDate: "2024-01-23",
    reason: "Family event",
    status: "pending"
  }
];

const mockClassAdvisorRequests = [
  {
    id: 3,
    studentName: "Charlie Brown",
    rollNo: "CS201",
    leaveType: "Emergency",
    startDate: "2024-01-22",
    endDate: "2024-01-24",
    reason: "Family emergency",
    status: "pending",
    tutorApproved: true
  },
  {
    id: 4,
    studentName: "Diana Prince",
    rollNo: "CS202",
    leaveType: "Medical",
    startDate: "2024-01-25",
    endDate: "2024-01-26",
    reason: "Medical consultation",
    status: "pending",
    tutorApproved: true
  }
];

export default function StaffDashboard() {
  const navigate = useNavigate();
  const [tutorRequests, setTutorRequests] = useState(mockTutorRequests);
  const [advisorRequests, setAdvisorRequests] = useState(mockClassAdvisorRequests);

  const handleTutorAction = (id: number, action: "approve" | "decline") => {
    setTutorRequests(prev => prev.filter(req => req.id !== id));
    // In real app, this would move to class advisor's queue if approved
  };

  const handleAdvisorAction = (id: number, action: "approve" | "decline") => {
    setAdvisorRequests(prev => prev.filter(req => req.id !== id));
    // In real app, this would move to HOD's queue if approved
  };

  const handleLogout = () => {
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted/30">
      {/* Header */}
      <header className="bg-card/95 backdrop-blur-sm border-b shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gradient-to-br from-primary to-primary-hover rounded-lg flex items-center justify-center">
                <UserCheck className="h-5 w-5 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-lg font-semibold text-foreground">Staff Dashboard</h1>
                <p className="text-sm text-muted-foreground">Tutor & Class Advisor Portal</p>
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
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="shadow-lg border-0 bg-card/95">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Tutor Requests</p>
                  <p className="text-2xl font-bold text-primary">{tutorRequests.length}</p>
                </div>
                <Users className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-lg border-0 bg-card/95">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Advisor Requests</p>
                  <p className="text-2xl font-bold text-secondary-foreground">{advisorRequests.length}</p>
                </div>
                <UserCheck className="h-8 w-8 text-secondary-foreground" />
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-lg border-0 bg-card/95">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Pending</p>
                  <p className="text-2xl font-bold text-warning">{tutorRequests.length + advisorRequests.length}</p>
                </div>
                <Clock className="h-8 w-8 text-warning" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tabbed Interface */}
        <Card className="shadow-lg border-0 bg-card/95">
          <CardHeader>
            <CardTitle>Leave Request Management</CardTitle>
            <CardDescription>Review and approve leave requests in your role capacity</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="tutor" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="tutor" className="flex items-center gap-2">
                  <Users className="h-4 w-4" />
                  As Tutor ({tutorRequests.length})
                </TabsTrigger>
                <TabsTrigger value="advisor" className="flex items-center gap-2">
                  <UserCheck className="h-4 w-4" />
                  As Class Advisor ({advisorRequests.length})
                </TabsTrigger>
              </TabsList>

              <TabsContent value="tutor" className="mt-6">
                <div className="space-y-4">
                  <div className="bg-muted/50 p-4 rounded-lg">
                    <p className="text-sm text-muted-foreground">
                      <strong>Approval Flow:</strong> As a tutor, your approval moves the request to the Class Advisor, then HOD, then Parent verification.
                    </p>
                  </div>
                  
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Student Details</TableHead>
                        <TableHead>Leave Type</TableHead>
                        <TableHead>Dates</TableHead>
                        <TableHead>Reason</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {tutorRequests.map((request) => (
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
                            <div className="flex gap-2">
                              <Button
                                onClick={() => handleTutorAction(request.id, "approve")}
                                size="sm"
                                className="bg-success hover:bg-success/90 gap-1"
                              >
                                <CheckCircle className="h-3 w-3" />
                                Approve
                              </Button>
                              <Button
                                onClick={() => handleTutorAction(request.id, "decline")}
                                variant="destructive"
                                size="sm"
                                className="gap-1"
                              >
                                <XCircle className="h-3 w-3" />
                                Decline
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                  
                  {tutorRequests.length === 0 && (
                    <div className="text-center py-8 text-muted-foreground">
                      No pending tutor requests at the moment.
                    </div>
                  )}
                </div>
              </TabsContent>

              <TabsContent value="advisor" className="mt-6">
                <div className="space-y-4">
                  <div className="bg-muted/50 p-4 rounded-lg">
                    <p className="text-sm text-muted-foreground">
                      <strong>Approval Flow:</strong> As a class advisor, these requests have been approved by the tutor. Your approval moves them to HOD, then Parent verification.
                    </p>
                  </div>
                  
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Student Details</TableHead>
                        <TableHead>Leave Type</TableHead>
                        <TableHead>Dates</TableHead>
                        <TableHead>Reason</TableHead>
                        <TableHead>Tutor Status</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {advisorRequests.map((request) => (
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
                            <Badge variant="approved">✓ Tutor Approved</Badge>
                          </TableCell>
                          <TableCell>
                            <div className="flex gap-2">
                              <Button
                                onClick={() => handleAdvisorAction(request.id, "approve")}
                                size="sm"
                                className="bg-success hover:bg-success/90 gap-1"
                              >
                                <CheckCircle className="h-3 w-3" />
                                Approve
                              </Button>
                              <Button
                                onClick={() => handleAdvisorAction(request.id, "decline")}
                                variant="destructive"
                                size="sm"
                                className="gap-1"
                              >
                                <XCircle className="h-3 w-3" />
                                Decline
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                  
                  {advisorRequests.length === 0 && (
                    <div className="text-center py-8 text-muted-foreground">
                      No pending class advisor requests at the moment.
                    </div>
                  )}
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}