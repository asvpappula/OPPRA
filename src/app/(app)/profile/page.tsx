
'use client'

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ArrowUpNarrowWide, Building, CircleDollarSign, Info, Search, Wallet } from "lucide-react";
import Link from "next/link";


export default function ProfilePage() {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-start">
        <div className="flex items-center gap-4">
            <Avatar className="h-16 w-16">
                <AvatarImage src="https://picsum.photos/100" data-ai-hint="user avatar" />
                <AvatarFallback>U</AvatarFallback>
            </Avatar>
            <div>
                <h1 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">Welcome back, Adithya! 👋</h1>
                <p className="text-muted-foreground">
                    Let's check your applications
                </p>
            </div>
        </div>
        <div className="flex items-center gap-4">
            <div className="text-right">
                <p className="text-sm text-muted-foreground">Credits Remaining</p>
                <p className="text-2xl font-bold">3</p>
            </div>
             <Button>
                <Wallet className="mr-2 h-4 w-4" /> Fund Account
            </Button>
            <Button variant="outline" asChild>
                <Link href="/profile/edit">Edit Profile</Link>
            </Button>
        </div>
      </div>
      
      <div className="text-sm text-muted-foreground flex items-center gap-2">
        <Info className="h-4 w-4" />
        We use this email to apply to jobs: pappula.asv@mail.hirajobs.com
      </div>

      <div>
        <div className="flex gap-2 mb-4">
            <Button variant="secondary">
                <ArrowUpNarrowWide className="mr-2 h-4 w-4" />
                Newest
            </Button>
            <Button variant="ghost">
                <Building className="mr-2 h-4 w-4" />
                Company
            </Button>
            <Button variant="ghost">
                <CircleDollarSign className="mr-2 h-4 w-4" />
                Salary
            </Button>
            <div className="flex-1" />
            <div className="relative w-full max-w-xs">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground"/>
                <Input placeholder="Search applications..." className="pl-10" />
            </div>
        </div>
        <Card className="bg-card/50">
            <CardHeader className="flex flex-row justify-between items-center">
                <CardTitle>Recent Applications</CardTitle>
                <CardDescription>You&apos;ve saved 0 minutes!</CardDescription>
            </CardHeader>
            <CardContent className="min-h-[400px] flex items-center justify-center">
                <div className="text-center text-muted-foreground">
                    <p>No applications yet. Hira is currently applying to jobs for you...</p>
                </div>
            </CardContent>
            <CardFooter className="flex justify-center items-center text-sm text-muted-foreground">
                <Button variant="ghost" size="sm">&lt;</Button>
                <span>Page 1 of 1</span>
                <Button variant="ghost" size="sm">&gt;</Button>
            </CardFooter>
        </Card>
      </div>

    </div>
  );
}
