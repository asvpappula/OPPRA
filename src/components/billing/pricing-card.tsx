
"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { Check } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

type PricingCardProps = {
  name: string;
  price: number;
  credits: number;
  pricePerCredit: number;
  features: string[];
  isPopular: boolean;
};

export default function PricingCard({ name, price, credits, pricePerCredit, features, isPopular }: PricingCardProps) {
  const { toast } = useToast();

  const handlePurchase = () => {
    // Mock purchase logic
    toast({
        title: "Purchase Successful!",
        description: `You've purchased the ${name} for $${price}.`,
    });
  }
  
  return (
    <Card className={cn("flex flex-col", isPopular && "border-primary shadow-lg shadow-primary/10")}>
      {isPopular && (
        <Badge className="absolute -top-3 right-4">POPULAR</Badge>
      )}
      <CardHeader>
        <CardTitle>{name}</CardTitle>
        <div className="flex items-baseline gap-2">
            <span className="text-4xl font-bold font-headline">${price}</span>
            <span className="text-muted-foreground">/ one-time</span>
        </div>
        <CardDescription>{credits} Credits (${pricePerCredit.toFixed(2)}/credit)</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        <ul className="space-y-2 text-sm">
          {features.map((feature) => (
            <li key={feature} className="flex items-center gap-2">
              <Check className="h-4 w-4 text-primary" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </CardContent>
      <CardFooter>
        <Button onClick={handlePurchase} className="w-full" variant={isPopular ? "default" : "outline"}>
          Purchase Plan
        </Button>
      </CardFooter>
    </Card>
  );
}
