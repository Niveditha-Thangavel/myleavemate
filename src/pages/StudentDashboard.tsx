import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { LogOut, MessageCircle, Send, Calendar, Clock, CheckCircle, XCircle, AlertCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";

// Mock data for demonstration
const mockLeaveHistory = [
  {
    id: 1,
    type: "Medical",
    startDate: "2024-01-15",
    endDate: "2024-01-17",
    status: "approved",
    remarks: "Fever and cold symptoms"
  },
  {
    id: 2,
    type: "General",
    startDate: "2024-01-10", 
    endDate: "2024-01-10",
    status: "pending",
    remarks: "Family function"
  },
  {
    id: 3,
    type: "Emergency",
    startDate: "2024-01-05",
    endDate: "2024-01-06", 
    status: "declined",
    remarks: "Family emergency - insufficient documentation"
  }
];

const StatusIcon = ({ status }: { status: string }) => {
  switch (status) {
    case "approved":
      return <CheckCircle className="h-4 w-4 text-success" />;
    case "declined":
      return <XCircle className="h-4 w-4 text-destructive" />;
    default:
      return <AlertCircle className="h-4 w-4 text-warning" />;
  }
};

export default function StudentDashboard() {
  const navigate = useNavigate();
  const [chatMessage, setChatMessage] = useState("");
  const [chatHistory, setChatHistory] = useState([
    {
      role: "bot",
      message: "Hi! I'm your leave assistant. Type something like 'I need leave for tomorrow' to get started.",
      timestamp: new Date()
    }
  ]);

  const handleChatSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatMessage.trim()) return;

    // Add user message
    const newUserMessage = {
      role: "user",
      message: chatMessage,
      timestamp: new Date()
    };

    // Simple bot response logic (demo)
    let botResponse = "I understand you want to apply for leave. Let me help you with that.";
    if (chatMessage.toLowerCase().includes("tomorrow")) {
      botResponse = "I see you need leave for tomorrow. What's the reason for your leave? (Medical/General/Emergency)";
    } else if (chatMessage.toLowerCase().includes("medical")) {
      botResponse = "For medical leave, please provide details about your condition. Do you have a medical certificate to upload?";
    } else if (chatMessage.toLowerCase().includes("general")) {
      botResponse = "For general leave, please specify the reason and confirm the dates.";
    }

    const newBotMessage = {
      role: "bot", 
      message: botResponse,
      timestamp: new Date()
    };

    setChatHistory(prev => [...prev, newUserMessage, newBotMessage]);
    setChatMessage("");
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
                <Calendar className="h-5 w-5 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-lg font-semibold text-foreground">Student Dashboard</h1>
                <p className="text-sm text-muted-foreground">Welcome back, Student</p>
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
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Leave History Section */}
          <div className="space-y-6">
            <Card className="shadow-lg border-0 bg-card/95">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-primary" />
                  Previous Leaves
                </CardTitle>
                <CardDescription>Your leave application history</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Type</TableHead>
                      <TableHead>Dates</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {mockLeaveHistory.map((leave) => (
                      <TableRow key={leave.id}>
                        <TableCell className="font-medium">{leave.type}</TableCell>
                        <TableCell className="text-sm">
                          {leave.startDate}
                          {leave.startDate !== leave.endDate && ` to ${leave.endDate}`}
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <StatusIcon status={leave.status} />
                            <Badge 
                              variant={
                                leave.status === "approved" ? "approved" : 
                                leave.status === "declined" ? "declined" : "pending"
                              }
                            >
                              {leave.status}
                            </Badge>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>

          {/* Chatbot Section */}
          <div className="space-y-6">
            <Card className="shadow-lg border-0 bg-card/95 h-[600px] flex flex-col">
              <CardHeader className="flex-shrink-0">
                <CardTitle className="flex items-center gap-2">
                  <MessageCircle className="h-5 w-5 text-primary" />
                  Apply for Leave
                </CardTitle>
                <CardDescription>Chat with our AI assistant to apply for leave</CardDescription>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col p-6">
                <ScrollArea className="flex-1 pr-4 mb-4">
                  <div className="space-y-4">
                    {chatHistory.map((chat, index) => (
                      <div
                        key={index}
                        className={`flex ${chat.role === "user" ? "justify-end" : "justify-start"}`}
                      >
                        <div
                          className={`max-w-[80%] rounded-lg px-4 py-2 ${
                            chat.role === "user"
                              ? "bg-primary text-primary-foreground"
                              : "bg-muted text-foreground"
                          }`}
                        >
                          <p className="text-sm">{chat.message}</p>
                          <p className="text-xs opacity-70 mt-1">
                            {chat.timestamp.toLocaleTimeString()}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
                <form onSubmit={handleChatSubmit} className="flex gap-2">
                  <Input
                    placeholder="Type your message... (e.g., 'I need leave for tomorrow')"
                    value={chatMessage}
                    onChange={(e) => setChatMessage(e.target.value)}
                    className="flex-1"
                  />
                  <Button type="submit" size="icon" className="bg-gradient-to-r from-primary to-primary-hover">
                    <Send className="h-4 w-4" />
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}