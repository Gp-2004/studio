
'use client';

import { AppShell } from '@/components/app-shell';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Package,
  CheckCircle,
  Truck,
  PackageCheck,
  Home,
} from 'lucide-react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Separator } from '@/components/ui/separator';
import { Progress } from '@/components/ui/progress';

const orders = [
  {
    id: 'ORD-001',
    book: {
      title: 'Quantum Physics for Beginners',
      author: 'Carl J. Pratt',
      imageId: 'book-1',
    },
    orderDate: 'July 28, 2024',
    deliveryDate: 'August 2, 2024',
    status: 'Delivered',
    progress: 100,
    statusUpdates: [
      { status: 'Delivered', date: 'July 31, 2024', icon: CheckCircle, color: 'text-green-500' },
      { status: 'Out for Delivery', date: 'July 31, 2024', icon: Truck, color: 'text-blue-500' },
      { status: 'Shipped', date: 'July 29, 2024', icon: PackageCheck, color: 'text-primary' },
      { status: 'Order Placed', date: 'July 28, 2024', icon: Home, color: 'text-muted-foreground' },
    ],
  },
];

export default function OrdersPage() {
  return (
    <AppShell>
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <h1 className="text-3xl font-headline font-bold flex items-center gap-2">
            <Package className="h-8 w-8" />
            My Orders
          </h1>
          <p className="text-muted-foreground mt-1">
            Track your book deliveries here.
          </p>
        </div>

        <div className="space-y-8">
          {orders.map((order) => {
            const bookImage = PlaceHolderImages.find(
              (p) => p.id === order.book.imageId
            );
            return (
              <Card key={order.id}>
                <CardHeader className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div>
                    <CardDescription>Order ID</CardDescription>
                    <CardTitle className="text-base">{order.id}</CardTitle>
                  </div>
                  <div>
                    <CardDescription>Order Date</CardDescription>
                    <CardTitle className="text-base">{order.orderDate}</CardTitle>
                  </div>
                  <div>
                    <CardDescription>Est. Delivery</CardDescription>
                    <CardTitle className="text-base">{order.deliveryDate}</CardTitle>
                  </div>
                  <div>
                    <CardDescription>Status</CardDescription>
                    <CardTitle className="text-base font-bold text-primary flex items-center">
                      <CheckCircle className="h-4 w-4 mr-2 text-green-500" />
                      {order.status}
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <Separator />
                  <div className="flex items-center gap-4">
                    {bookImage && (
                      <div className="relative h-24 w-16 rounded overflow-hidden">
                        <Image
                          src={bookImage.imageUrl}
                          alt={order.book.title}
                          fill
                          className="object-cover"
                        />
                      </div>
                    )}
                    <div>
                      <p className="font-semibold">{order.book.title}</p>
                      <p className="text-sm text-muted-foreground">
                        by {order.book.author}
                      </p>
                    </div>
                  </div>
                  <div className="space-y-4 pt-4">
                    <Progress value={order.progress} className="h-2" />
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      {order.statusUpdates.map((update, index) => (
                        <div key={index} className={`flex items-start gap-2 ${order.progress >= ((4-index-1)/3) * 100 ? 'opacity-100' : 'opacity-40'}`}>
                          <update.icon className={`h-6 w-6 mt-1 flex-shrink-0 ${update.color}`} />
                          <div>
                            <p className="font-medium">{update.status}</p>
                            <p className="text-xs text-muted-foreground">{update.date}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </AppShell>
  );
}
