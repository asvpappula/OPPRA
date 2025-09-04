
import { creditHistory } from "@/lib/mock-data";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";

export default function CreditTracker() {
  const currentCredits = creditHistory.reduce((acc, item) => acc + item.amount, 0);

  return (
    <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
        <Card className="md:col-span-1 flex flex-col justify-center items-center text-center p-6">
            <CardHeader>
                <CardDescription>Current Balance</CardDescription>
                <CardTitle className="text-6xl">{currentCredits}</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground">Credits</p>
            </CardContent>
        </Card>
      <Card className="md:col-span-2">
        <CardHeader>
          <CardTitle>Credit History</CardTitle>
          <CardDescription>A log of your credit usage and purchases.</CardDescription>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-64">
            <div className="space-y-4 pr-4">
              {creditHistory.map((item, index) => (
                <div key={item.id}>
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="font-medium">{item.description}</p>
                            <p className="text-sm text-muted-foreground">{new Date(item.date).toLocaleDateString()}</p>
                        </div>
                        <p className={`font-semibold ${item.amount > 0 ? 'text-green-500' : 'text-red-500'}`}>
                            {item.amount > 0 ? `+${item.amount}` : item.amount}
                        </p>
                    </div>
                    {index < creditHistory.length - 1 && <Separator className="mt-4"/>}
                </div>
              ))}
            </div>
          </ScrollArea>
        </CardContent>
      </Card>
    </div>
  );
}
