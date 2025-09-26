import { AppShell } from '@/components/app-shell';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Edit } from 'lucide-react';

const user = {
  name: 'Alex Johnson',
  email: 'alex.j@university.edu',
  course: 'Computer Science',
  preferences:
    'Sci-Fi novels, Programming textbooks (Python, Rust), and historical non-fiction.',
  avatarId: 'user-avatar-1',
  address: {
    street: '123 University Ave',
    city: 'Studentville',
    state: 'CA',
    zip: '90210',
  },
};

export default function ProfilePage() {
  const userAvatar = PlaceHolderImages.find((p) => p.id === user.avatarId);

  return (
    <AppShell>
      <div className="max-w-4xl mx-auto space-y-6">
        <Card>
          <CardHeader className="flex flex-col md:flex-row items-start md:items-center gap-4">
            <div className="relative">
              <Avatar className="h-24 w-24 border-4 border-background shadow-md">
                {userAvatar && (
                  <AvatarImage src={userAvatar.imageUrl} alt={user.name} />
                )}
                <AvatarFallback className="text-3xl">
                  {user.name.charAt(0)}
                </AvatarFallback>
              </Avatar>
              <Button
                size="icon"
                variant="outline"
                className="absolute -bottom-2 -right-2 rounded-full h-8 w-8 bg-background"
              >
                <Edit className="h-4 w-4" />
              </Button>
            </div>
            <div className="flex-grow">
              <h1 className="text-3xl font-headline font-bold">{user.name}</h1>
              <p className="text-muted-foreground">{user.email}</p>
            </div>
          </CardHeader>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Your Profile</CardTitle>
            <CardDescription>
              This information helps us suggest relevant books and find matches
              for you.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="courses">Your Courses / Major</Label>
                <Input id="courses" defaultValue={user.course} />
                <p className="text-xs text-muted-foreground">
                  e.g., "Computer Science", "ENG 101, MATH 203, HIST 400"
                </p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="preferences">Book Preferences</Label>
                <Textarea
                  id="preferences"
                  defaultValue={user.preferences}
                  rows={4}
                />
                <p className="text-xs text-muted-foreground">
                  e.g., "I enjoy fantasy novels, biographies, and textbooks on
                  machine learning."
                </p>
              </div>
              <div className="flex justify-end">
                <Button>Save Changes</Button>
              </div>
            </form>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">
              Shipping Information
            </CardTitle>
            <CardDescription>
              Your address for book deliveries.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="street">Street Address</Label>
                <Input id="street" defaultValue={user.address.street} />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="space-y-2 sm:col-span-1">
                  <Label htmlFor="city">City</Label>
                  <Input id="city" defaultValue={user.address.city} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="state">State</Label>
                  <Input id="state" defaultValue={user.address.state} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="zip">Zip Code</Label>
                  <Input id="zip" defaultValue={user.address.zip} />
                </div>
              </div>
              <div className="flex justify-end">
                <Button>Save Address</Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
