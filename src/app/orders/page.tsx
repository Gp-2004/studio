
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
  Hourglass,
  BookOpen,
  Loader2,
} from 'lucide-react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Separator } from '@/components/ui/separator';
import { Progress } from '@/components/ui/progress';
import { useEffect, useState } from 'react';

type Status = 'Delivered' | 'In Transit' | 'Shipped' | 'Order Placed';
type StatusIconType = typeof CheckCircle | typeof Truck | typeof PackageCheck | typeof Home | typeof Hourglass;

const statusIcons: Record<Status, StatusIconType> = {
  Delivered: CheckCircle,
  'In Transit': Truck,
  Shipped: PackageCheck,
  'Order Placed': Home,
};

const statusColors: Record<Status, string> = {
  Delivered: 'text-green-500',
  'In Transit': 'text-blue-500',
  Shipped: 'text-primary',
  'Order Placed': 'text-muted-foreground',
};

type Order = {
    id: string;
    book: {
        title: string;
        author: string;
        imageId: string;
    },
    orderDate: string;
    deliveryDate: string;
    status: Status;
    progress: number;
    statusUpdates: {
        status: string;
        date: string;
        icon: StatusIconType;
        color: string;
        active: boolean;
    }[];
}

const getIconFromString = (iconName: string): StatusIconType => {
    switch (iconName) {
        case 'Home': return Home;
        case 'PackageCheck': return PackageCheck;
        case 'Truck': return Truck;
        case 'CheckCircle': return CheckCircle;
        default: return Hourglass;
    }
}


const defaultOrders: Order[] = [
    {
      id: 'ORD-001',
      book: {
        title: 'Quantum Physics for Beginners',
        author: 'Carl J. Pratt',
        imageId: 'book-1',
      },
      orderDate: 'July 28, 2024',
      deliveryDate: 'August 2, 2024',
      status: 'Delivered' as Status,
      progress: 100,
      statusUpdates: [
        { status: 'Delivered', date: 'July 31, 2024', icon: CheckCircle, color: 'text-green-500', active: true },
        { status: 'Out for Delivery', date: 'July 31, 2024', icon: Truck, color: 'text-blue-500', active: true },
        { status: 'Shipped', date: 'July 29, 2024', icon: PackageCheck, color: 'text-primary', active: true },
        { status: 'Order Placed', date: 'July 28, 2024', icon: Home, color: 'text-muted-foreground', active: true },
      ],
    },
    {
      id: 'ORD-002',
      book: {
        title: 'Astrophysics for People in a Hurry',
        author: 'Neil deGrasse Tyson',
        imageId: 'book-4',
      },
      orderDate: 'August 1, 2024',
      deliveryDate: 'August 5, 2024',
      status: 'In Transit' as Status,
      progress: 66,
      statusUpdates: [
          { status: 'Delivered', date: 'Est. Aug 5', icon: CheckCircle, color: 'text-gray-500', active: false },
          { status: 'Out for Delivery', date: 'Est. Aug 4', icon: Truck, color: 'text-gray-500', active: false },
          { status: 'Shipped', date: 'August 2, 2024', icon: PackageCheck, color: 'text-primary', active: true },
          { status: 'Order Placed', date: 'August 1, 2024', icon: Home, color: 'text-muted-foreground', active: true },
      ],
    },
  ];

export default function OrdersPage() {
    const [orders, setOrders] = useState<Order[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const storedOrders = sessionStorage.getItem('userOrders');
        if (storedOrders) {
            const parsedOrders = JSON.parse(storedOrders).map((order: any) => ({
                ...order,
                statusUpdates: order.statusUpdates.map((update: any) => ({
                    ...update,
                    icon: getIconFromString(update.icon)
                }))
            }));
            setOrders(parsedOrders);
        } else {
            setOrders(defaultOrders);
        }
        setIsLoading(false);
    }, []);


  if (isLoading) {
    return (
        <AppShell>
            <div className="flex justify-center items-center h-full">
                <Loader2 className="h-8 w-8 animate-spin" />
            </div>
        </AppShell>
    )
  }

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

        {orders.length === 0 ? (
            <Card className="text-center p-12">
                <BookOpen className="mx-auto h-12 w-12 text-muted-foreground/50" />
                <CardTitle className="mt-4">No Orders Yet</CardTitle>
                <CardDescription className="mt-2">
                    You haven't placed any orders. Start by finding a book you like!
                </CardDescription>
            </Card>
        ) : (
            <div className="space-y-8">
            {orders.map((order) => {
                const bookImage = PlaceHolderImages.find(
                (p) => p.id === order.book.imageId
                );
                const StatusIcon = statusIcons[order.status] || Hourglass;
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
                        <CardTitle className={`text-base font-bold ${statusColors[order.status]} flex items-center`}>
                        <StatusIcon className={`h-4 w-4 mr-2`} />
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
                        {order.statusUpdates.map((update, index) => {
                          const Icon = update.icon;
                          return (
                            <div key={index} className={`flex items-start gap-2 ${update.active ? 'opacity-100' : 'opacity-40'}`}>
                              <Icon className={`h-6 w-6 mt-1 flex-shrink-0 ${update.color}`} />
                              <div>
                                <p className="font-medium">{update.status}</p>
                                <p className="text-xs text-muted-foreground">{update.date}</p>
                              </div>
                            </div>
                          )
                        })}
                        </div>
                    </div>
                    </CardContent>
                </Card>
                );
            })}
            </div>
        )}

      </div>
    </AppShell>
  );
}
