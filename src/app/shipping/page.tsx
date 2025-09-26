'use client';

import { useState, use } from 'react';
import Link from 'next/link';
import { useSearchParams, notFound } from 'next/navigation';
import { AppShell } from '@/components/app-shell';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { ToastAction } from '@/components/ui/toast';
import { format } from 'date-fns';
import { Calendar as CalendarIcon, CheckCircle } from 'lucide-react';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { cn } from '@/lib/utils';
import { books } from '@/lib/books';

const user = {
  address: {
    street: '123 University Ave',
    city: 'Studentville',
    state: 'CA',
    zip: '90210',
  },
};

const SHIPPING_COST = 5.0;

export default function ShippingPage() {
  const { toast } = useToast();
  const searchParams = use(Promise.resolve(useSearchParams()));
  const bookId = searchParams.get('bookId');
  const book = books.find((b) => b.id === bookId);

  const [deliveryDate, setDeliveryDate] = useState<Date>();
  const [isOrderPlaced, setIsOrderPlaced] = useState(false);

  if (!book) {
    return notFound();
  }

  const bookImage = PlaceHolderImages.find((p) => p.id === book.imageId);
  const total = book.price + SHIPPING_COST;

  const handlePlaceOrder = () => {
    toast({
      title: 'Order Placed!',
      description: 'Your book is on its way.',
      action: (
        <ToastAction altText="View Orders" asChild>
          <Link href="/orders">View My Orders</Link>
        </ToastAction>
      ),
    });
    setIsOrderPlaced(true);
  };

  if (isOrderPlaced) {
    return (
      <AppShell>
        <div className="max-w-2xl mx-auto">
          <Card className="text-center p-8">
            <CheckCircle className="mx-auto h-16 w-16 text-green-500" />
            <CardTitle className="text-3xl font-headline mt-4">
              Thank You!
            </CardTitle>
            <CardDescription className="mt-2">
              Your order for "{book.title}" has been successfully placed. You can
              track its status on your orders page.
            </CardDescription>
            <CardFooter className="flex-col gap-4 mt-6">
              <Button asChild size="lg">
                <Link href="/orders">Track My Order</Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/dashboard">Continue Shopping</Link>
              </Button>
            </CardFooter>
          </Card>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">
                Shipping Address
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="street">Street Address</Label>
                <Input id="street" defaultValue={user.address.street} />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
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
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Delivery Date</CardTitle>
            </CardHeader>
            <CardContent>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant={'outline'}
                    className={cn(
                      'w-full justify-start text-left font-normal',
                      !deliveryDate && 'text-muted-foreground'
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {deliveryDate ? (
                      format(deliveryDate, 'PPP')
                    ) : (
                      <span>Pick a delivery date</span>
                    )}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={deliveryDate}
                    onSelect={setDeliveryDate}
                    initialFocus
                    disabled={(date) => date < new Date()}
                  />
                </PopoverContent>
              </Popover>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-4">
                {bookImage && (
                  <div className="relative h-24 w-16 rounded overflow-hidden">
                    <Image
                      src={bookImage.imageUrl}
                      alt={book.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                )}
                <div>
                  <p className="font-semibold">{book.title}</p>
                  <p className="text-sm text-muted-foreground">
                    by {book.author}
                  </p>
                  <p className="text-lg font-bold mt-1">
                    ${book.price.toFixed(2)}
                  </p>
                </div>
              </div>
              <Separator />
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>${book.price.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span>${SHIPPING_COST.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Taxes</span>
                  <span>Calculated at next step</span>
                </div>
              </div>
              <Separator />
              <div className="flex justify-between font-bold text-lg">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </CardContent>
            <CardFooter>
              <Button
                size="lg"
                className="w-full"
                onClick={handlePlaceOrder}
                disabled={!deliveryDate}
              >
                Place Order
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}
