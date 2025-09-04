
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { Application } from "@/lib/mock-data";

const statusConfig: { [key in Application['status']]: { variant: 'default' | 'secondary' | 'outline' | 'destructive', className?: string } } = {
  Applied: { variant: "secondary" },
  Viewed: { variant: "outline" },
  Interviewing: { variant: "default", className: "bg-blue-500/20 text-blue-400 border-blue-500/30 hover:bg-blue-500/30" },
  Offer: { variant: "default", className: "bg-green-500/20 text-green-400 border-green-500/30 hover:bg-green-500/30" },
  Rejected: { variant: "destructive" },
};

export default function ApplicationsTable({ applications }: { applications: Application[] }) {
    if (!applications || applications.length === 0) {
        return (
            <Card>
                <CardContent className="p-6 text-center">
                    <p className="text-muted-foreground">You haven&apos;t applied to any jobs yet.</p>
                </CardContent>
            </Card>
        )
    }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Your Applications</CardTitle>
        <CardDescription>
          A log of all jobs you&apos;ve applied to through HiraJobs.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead className="w-[300px]">Job Title</TableHead>
                        <TableHead>Company</TableHead>
                        <TableHead>Date Applied</TableHead>
                        <TableHead className="text-right">Status</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {applications.map((app) => (
                        <TableRow key={app.id}>
                            <TableCell className="font-medium">{app.jobTitle}</TableCell>
                            <TableCell>{app.company}</TableCell>
                            <TableCell>{new Date(app.dateApplied).toLocaleDateString()}</TableCell>
                            <TableCell className="text-right">
                                <Badge variant={statusConfig[app.status].variant} className={statusConfig[app.status].className}>{app.status}</Badge>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
      </CardContent>
    </Card>
  );
}
