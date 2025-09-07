
import { Separator } from "@/components/ui/separator";
import ApplicationsTable from "@/components/applications/applications-table";
import { applications } from "@/lib/mock-data";

export default function ApplicationsPage() {
    return (
        <div className="space-y-8">
            <div>
                <h1 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">Application Tracking</h1>
                <p className="text-muted-foreground">
                    Monitor the status of all your submitted job applications.
                </p>
            </div>
            <Separator />
            <ApplicationsTable applications={applications} />
        </div>
    );
}
