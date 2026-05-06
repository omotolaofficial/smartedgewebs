import { useState, useEffect } from 'react';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { db } from '../../firebase';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { CalendarDays, MessageSquare, Image as ImageIcon, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Dashboard() {
  const [stats, setStats] = useState({
    totalBookings: 0,
    newBookings: 0,
    newMessages: 0,
    totalProjects: 0,
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        // Fetch Bookings
        const bookingsSnapshot = await getDocs(collection(db, 'projectRequests'));
        const totalBookings = bookingsSnapshot.size;
        const newBookings = bookingsSnapshot.docs.filter(doc => doc.data().status === 'new').length;

        // Fetch Messages
        const messagesSnapshot = await getDocs(collection(db, 'messages'));
        const newMessages = messagesSnapshot.docs.filter(doc => doc.data().status === 'unread').length;

        // Fetch Portfolio
        const portfolioSnapshot = await getDocs(collection(db, 'portfolio'));
        const totalProjects = portfolioSnapshot.size;

        setStats({
          totalBookings,
          newBookings,
          newMessages,
          totalProjects,
        });
      } catch (error) {
        console.error("Error fetching stats:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  const statCards = [
    {
      title: 'Total Bookings',
      value: stats.totalBookings,
      subtitle: `${stats.newBookings} new requests`,
      icon: CalendarDays,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
      link: '/admin/bookings'
    },
    {
      title: 'Unread Messages',
      value: stats.newMessages,
      subtitle: 'From contact form',
      icon: MessageSquare,
      color: 'text-amber-600',
      bgColor: 'bg-amber-100',
      link: '/admin/messages'
    },
    {
      title: 'Portfolio Projects',
      value: stats.totalProjects,
      subtitle: 'Live on website',
      icon: ImageIcon,
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-100',
      link: '/admin/portfolio'
    }
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard Overview</h1>
        <p className="text-muted-foreground mt-2">Welcome back. Here's what's happening with your agency today.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {statCards.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Link key={index} to={stat.link} className="block group">
              <Card className="transition-all hover:shadow-md border-border/50">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    {stat.title}
                  </CardTitle>
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${stat.bgColor}`}>
                    <Icon className={`w-5 h-5 ${stat.color}`} />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">{stat.value}</div>
                  <p className="text-xs text-muted-foreground mt-1">
                    {stat.subtitle}
                  </p>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
