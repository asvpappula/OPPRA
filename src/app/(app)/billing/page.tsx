
import { Separator } from "@/components/ui/separator";
import CreditTracker from "@/components/billing/credit-tracker";
import PricingCard from "@/components/billing/pricing-card";
import { Check } from "lucide-react";

const tiers = [
  {
    name: "Starter Pack",
    price: 10,
    credits: 10,
    pricePerCredit: 1,
    features: ["10 job applications", "Basic AI matching"],
    isPopular: false,
  },
  {
    name: "Pro Pack",
    price: 45,
    credits: 50,
    pricePerCredit: 0.9,
    features: ["50 job applications", "Advanced AI matching", "Priority support"],
    isPopular: true,
  },
  {
    name: "Mega Pack",
    price: 80,
    credits: 100,
    pricePerCredit: 0.8,
    features: ["100 job applications", "Advanced AI matching", "Priority support", "Application tracking"],
    isPopular: false,
  },
];


export default function BillingPage() {
    return (
        <div className="space-y-12">
            <div>
                <h1 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">Billing & Credits</h1>
                <p className="text-muted-foreground">
                    Manage your subscription, credits, and view your usage history.
                </p>
            </div>
            <CreditTracker />
            <Separator />
            <div className="space-y-6">
                <div className="text-center">
                    <h2 className="font-headline text-3xl font-bold">Find the perfect plan</h2>
                    <p className="text-muted-foreground">Purchase more credits to continue your job search.</p>
                </div>
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8">
                    {tiers.map((tier) => (
                        <PricingCard key={tier.name} {...tier} />
                    ))}
                </div>
            </div>
        </div>
    );
}
