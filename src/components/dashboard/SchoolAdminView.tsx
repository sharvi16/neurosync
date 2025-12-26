import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const users = [
  { id: "T-1001", name: "Sarah Connor", role: "Teacher", status: "Active", email: "sarah.c@school.edu" },
  { id: "S-2045", name: "John Doe", role: "Student", status: "Active", email: "john.d@student.school.edu" },
  { id: "S-2046", name: "Jane Smith", role: "Student", status: "Inactive", email: "jane.s@student.school.edu" },
  { id: "T-1002", name: "Kyle Reese", role: "Teacher", status: "Active", email: "kyle.r@school.edu" },
  { id: "S-2047", name: "Bobby Tables", role: "Student", status: "Active", email: "bobby.t@student.school.edu" },
  { id: "S-2048", name: "Alice Wonderland", role: "Student", status: "Inactive", email: "alice.w@student.school.edu" },
  { id: "T-1003", name: "Gandalf Grey", role: "Teacher", status: "Active", email: "gandalf@school.edu" },
];

export function SchoolAdminView() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">School Administration</h2>
        <p className="text-muted-foreground">Manage teachers, students, and staff access.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>User Directory</CardTitle>
          <CardDescription>A list of all registered users in your school.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[250px]">User</TableHead>
                  <TableHead>ID</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Email</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {users.map((user) => (
                  <TableRow key={user.id}>
                    <TableCell className="font-medium">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-8 w-8">
                          <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.name}`} />
                          <AvatarFallback>{user.name.substring(0, 2).toUpperCase()}</AvatarFallback>
                        </Avatar>
                        <span className="whitespace-nowrap">{user.name}</span>
                      </div>
                    </TableCell>
                    <TableCell>{user.id}</TableCell>
                    <TableCell>{user.role}</TableCell>
                    <TableCell>
                      <Badge 
                        variant={user.status === 'Active' ? 'default' : 'secondary'}
                        className={user.status === 'Active' ? 'bg-green-500 hover:bg-green-600' : 'bg-gray-500 hover:bg-gray-600'}
                      >
                        {user.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right text-muted-foreground">{user.email}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
