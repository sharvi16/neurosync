import { Layout } from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Users, Activity, AlertTriangle, Send } from "lucide-react";

const TeacherDashboard = () => {
  const { toast } = useToast();

  const handleTriggerRemedial = () => {
    toast({
      title: "Remedial Content Sent",
      description: "5 Personalized PDFs sent to at-risk students.",
    });
  };

  // Mock data for the heatmap
  // 5x6 grid = 30 students
  const students = Array.from({ length: 30 }, (_, i) => {
    // Mark specific indices as confused (Red/Orange)
    const isConfused = [7, 12, 18, 25].includes(i);
    return {
      id: i + 1,
      status: isConfused ? "confused" : "ok",
      name: `Student ${i + 1}`,
    };
  });

  const liveFeed = [
    { id: 1, time: "10:02 AM", message: "Student A switched tabs", type: "warning" },
    { id: 2, time: "10:05 AM", message: "Student B flagged a doubt", type: "alert" },
    { id: 3, time: "10:08 AM", message: "Student C completed the quiz", type: "success" },
    { id: 4, time: "10:12 AM", message: "Student D is idle for 5m", type: "warning" },
  ];

  return (
    <Layout>
      <div className="p-4 sm:p-6 space-y-4 sm:space-y-6">
        <div className="flex flex-col space-y-2">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Teacher Dashboard</h1>
          <p className="text-sm sm:text-base text-muted-foreground">Real-time classroom monitoring and analytics.</p>
        </div>

        {/* Key Metrics */}
        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Class Engagement</CardTitle>
              <Activity className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">88%</div>
              <p className="text-xs text-muted-foreground">+2% from last hour</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">At-Risk Students</CardTitle>
              <AlertTriangle className="h-4 w-4 text-destructive" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-destructive">5</div>
              <p className="text-xs text-muted-foreground">Needs attention</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Topic Completion</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">72%</div>
              <p className="text-xs text-muted-foreground">On track</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 grid-cols-1 md:grid-cols-3 lg:grid-cols-4">
          {/* Confusion Heatmap - Takes up 2/3 or 3/4 space */}
          <Card className="col-span-1 md:col-span-2 lg:col-span-3">
            <CardHeader>
              <CardTitle>Classroom Confusion Heatmap</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10 gap-2 sm:gap-4 p-2 sm:p-4 bg-muted/20 rounded-lg justify-items-center overflow-x-auto">
                {students.map((student) => (
                  <div
                    key={student.id}
                    className={`w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-md flex items-center justify-center text-[10px] sm:text-xs font-bold border-2 transition-all hover:scale-110 cursor-pointer ${
                      student.status === "confused"
                        ? "bg-red-100 border-red-500 text-red-700 animate-pulse"
                        : "bg-green-100 border-green-500 text-green-700"
                    }`}
                    title={student.name}
                  >
                    {student.id}
                  </div>
                ))}
              </div>
              <div className="mt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
                <div className="flex gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-green-100 border border-green-500 rounded"></div>
                    <span>Active/Understood</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-red-100 border border-red-500 rounded"></div>
                    <span>Confused/Stuck</span>
                  </div>
                </div>
                <Button onClick={handleTriggerRemedial} className="bg-indigo-600 hover:bg-indigo-700 w-full sm:w-auto">
                  <Send className="w-4 h-4 mr-2" />
                  Trigger Remedial Content
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Live Feed Sidebar */}
          <Card className="col-span-1 md:col-span-1">
            <CardHeader>
              <CardTitle>Live Feed</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {liveFeed.map((item) => (
                  <div key={item.id} className="flex flex-col space-y-1 border-b pb-3 last:border-0">
                    <span className="text-xs text-muted-foreground">{item.time}</span>
                    <p className="text-sm font-medium">{item.message}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
};

export default TeacherDashboard;
