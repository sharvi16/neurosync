import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { Plus, Server, Globe, DollarSign } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const revenueData = [
  { name: 'Jan', revenue: 4000 },
  { name: 'Feb', revenue: 3000 },
  { name: 'Mar', revenue: 2000 },
  { name: 'Apr', revenue: 2780 },
  { name: 'May', revenue: 1890 },
  { name: 'Jun', revenue: 2390 },
  { name: 'Jul', revenue: 3490 },
];

const schools = [
  { id: 1, name: "Springfield High", region: "North America", status: "Active", users: 1200 },
  { id: 2, name: "Westside Academy", region: "Europe", status: "Active", users: 850 },
  { id: 3, name: "East Bridge School", region: "Asia", status: "Onboarding", users: 0 },
  { id: 4, name: "Saint Mary's Institute", region: "South America", status: "Active", users: 2100 },
  { id: 5, name: "Tech Valley High", region: "North America", status: "Maintenance", users: 1500 },
];

export function SuperAdminView() {
  const { toast } = useToast();

  const handleDeploy = () => {
    toast({
      title: "Deployment Started",
      description: "New instance deployment has been initiated.",
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Platform Overview</h2>
          <p className="text-muted-foreground">Manage global infrastructure and revenue.</p>
        </div>
        <Button onClick={handleDeploy} className="bg-indigo-600 hover:bg-indigo-700">
          <Plus className="mr-2 h-4 w-4" /> Deploy New Instance
        </Button>
      </div>

      <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-7">
        {/* Global Revenue Chart */}
        <Card className="col-span-1 md:col-span-2 lg:col-span-4">
          <CardHeader>
            <CardTitle>Global Revenue</CardTitle>
            <CardDescription>Monthly revenue across all regions.</CardDescription>
          </CardHeader>
          <CardContent className="pl-2">
            <div className="h-[250px] sm:h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis 
                    dataKey="name" 
                    stroke="#888888" 
                    fontSize={12} 
                    tickLine={false} 
                    axisLine={false} 
                  />
                  <YAxis 
                    stroke="#888888" 
                    fontSize={12} 
                    tickLine={false} 
                    axisLine={false} 
                    tickFormatter={(value) => `$${value}`} 
                  />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))', color: 'hsl(var(--foreground))' }}
                    itemStyle={{ color: 'hsl(var(--primary))' }}
                  />
                  <Bar dataKey="revenue" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Onboarded Schools List */}
        <Card className="col-span-1 md:col-span-2 lg:col-span-3">
          <CardHeader>
            <CardTitle>Onboarded Schools</CardTitle>
            <CardDescription>Recent school deployments and status.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {schools.map((school) => (
                <div key={school.id} className="flex items-center justify-between p-2 rounded-lg hover:bg-muted/50 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="h-9 w-9 rounded-full bg-primary/10 flex items-center justify-center">
                      <SchoolIcon status={school.status} />
                    </div>
                    <div>
                      <p className="text-sm font-medium leading-none">{school.name}</p>
                      <p className="text-xs text-muted-foreground">{school.region}</p>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <StatusBadge status={school.status} />
                    <span className="text-xs text-muted-foreground">{school.users} users</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function SchoolIcon({ status }: { status: string }) {
  if (status === 'Active') return <Globe className="h-4 w-4 text-green-500" />;
  if (status === 'Maintenance') return <Server className="h-4 w-4 text-yellow-500" />;
  return <Server className="h-4 w-4 text-muted-foreground" />;
}

function StatusBadge({ status }: { status: string }) {
  const styles = {
    Active: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
    Onboarding: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
    Maintenance: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400",
  };
  
  const style = styles[status as keyof typeof styles] || "bg-gray-100 text-gray-700";

  return (
    <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${style}`}>
      {status}
    </span>
  );
}
