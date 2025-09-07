
import { Separator } from "@/components/ui/separator";
import ProfileForm from "@/components/profile/profile-form";

export default function ProfilePage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">Profile Management</h1>
        <p className="text-muted-foreground">
          This is your professional blueprint. Keep it sharp and up-to-date.
        </p>
      </div>
      <Separator />
      <div className="mx-auto w-full">
          <ProfileForm />
      </div>
    </div>
  );
}
