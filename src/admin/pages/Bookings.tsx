import React, { useState, useEffect } from 'react';
import { collection, getDocs, doc, deleteDoc, updateDoc, orderBy, query } from 'firebase/firestore';
import { db } from '../../firebase';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Loader2, Trash2, Eye, X } from 'lucide-react';

interface Booking {
  id: string;
  name: string;
  email: string;
  phone: string;
  company?: string;
  projectType: string;
  description: string;
  problem: string;
  hasExistingWebsite: string;
  referenceLinks?: string;
  designStyle: string;
  colors?: string;
  inspirationLinks?: string;
  budget: string;
  timeline: string;
  timestamp: string;
  status: string;
}

export function Bookings() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);

  const fetchBookings = async () => {
    try {
      const q = query(collection(db, 'projectRequests'), orderBy('timestamp', 'desc'));
      const snapshot = await getDocs(q);
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Booking));
      setBookings(data);
    } catch (error) {
      console.error("Error fetching bookings:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleDelete = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (window.confirm('Are you sure you want to delete this booking request?')) {
      try {
        await deleteDoc(doc(db, 'projectRequests', id));
        setBookings(bookings.filter(b => b.id !== id));
        if (selectedBooking?.id === id) setSelectedBooking(null);
      } catch (error) {
        console.error("Error deleting booking:", error);
      }
    }
  };

  const handleView = async (booking: Booking) => {
    setSelectedBooking(booking);
    if (booking.status === 'new') {
      try {
        await updateDoc(doc(db, 'projectRequests', booking.id), { status: 'read' });
        setBookings(bookings.map(b => b.id === booking.id ? { ...b, status: 'read' } : b));
      } catch (error) {
        console.error("Error updating status:", error);
      }
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Project Bookings</h1>
      </div>

      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-muted-foreground uppercase bg-muted/50 border-b border-border">
                <tr>
                  <th className="px-6 py-4 font-medium">Client</th>
                  <th className="px-6 py-4 font-medium">Project Type</th>
                  <th className="px-6 py-4 font-medium">Budget</th>
                  <th className="px-6 py-4 font-medium">Date</th>
                  <th className="px-6 py-4 font-medium">Status</th>
                  <th className="px-6 py-4 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {bookings.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-6 py-8 text-center text-muted-foreground">
                      No booking requests found.
                    </td>
                  </tr>
                ) : (
                  bookings.map((booking) => (
                    <tr 
                      key={booking.id} 
                      className={`hover:bg-muted/30 transition-colors cursor-pointer ${booking.status === 'new' ? 'bg-primary/5 font-medium' : ''}`}
                      onClick={() => handleView(booking)}
                    >
                      <td className="px-6 py-4">
                        <div className="font-medium text-foreground">{booking.name}</div>
                        <div className="text-xs text-muted-foreground">{booking.email}</div>
                      </td>
                      <td className="px-6 py-4">{booking.projectType}</td>
                      <td className="px-6 py-4">{booking.budget}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {new Date(booking.timestamp).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                          booking.status === 'new' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'
                        }`}>
                          {booking.status === 'new' ? 'New' : 'Read'}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Button variant="ghost" size="icon" onClick={(e) => { e.stopPropagation(); handleView(booking); }}>
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive hover:bg-destructive/10" onClick={(e) => handleDelete(booking.id, e)}>
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Booking Details Modal */}
      {selectedBooking && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <Card className="w-full max-w-3xl max-h-[90vh] flex flex-col shadow-2xl">
            <CardHeader className="flex flex-row items-center justify-between border-b border-border pb-4">
              <div>
                <CardTitle>Project Request Details</CardTitle>
                <p className="text-sm text-muted-foreground mt-1">Submitted on {new Date(selectedBooking.timestamp).toLocaleString()}</p>
              </div>
              <Button variant="ghost" size="icon" onClick={() => setSelectedBooking(null)}>
                <X className="w-5 h-5" />
              </Button>
            </CardHeader>
            <CardContent className="overflow-y-auto p-6 space-y-8">
              
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-3">Client Information</h4>
                  <div className="space-y-2 text-sm">
                    <p><span className="font-medium">Name:</span> {selectedBooking.name}</p>
                    <p><span className="font-medium">Email:</span> <a href={`mailto:${selectedBooking.email}`} className="text-primary hover:underline">{selectedBooking.email}</a></p>
                    <p><span className="font-medium">Phone:</span> {selectedBooking.phone}</p>
                    {selectedBooking.company && <p><span className="font-medium">Company:</span> {selectedBooking.company}</p>}
                  </div>
                </div>
                <div>
                  <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-3">Project Overview</h4>
                  <div className="space-y-2 text-sm">
                    <p><span className="font-medium">Type:</span> {selectedBooking.projectType}</p>
                    <p><span className="font-medium">Budget:</span> {selectedBooking.budget}</p>
                    <p><span className="font-medium">Timeline:</span> {selectedBooking.timeline}</p>
                    <p><span className="font-medium">Existing Website:</span> {selectedBooking.hasExistingWebsite}</p>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-3">Project Details</h4>
                <div className="bg-muted/30 p-4 rounded-lg space-y-4 text-sm">
                  <div>
                    <p className="font-medium mb-1">Description:</p>
                    <p className="whitespace-pre-wrap text-muted-foreground">{selectedBooking.description}</p>
                  </div>
                  <div>
                    <p className="font-medium mb-1">Problem to Solve:</p>
                    <p className="whitespace-pre-wrap text-muted-foreground">{selectedBooking.problem}</p>
                  </div>
                  {selectedBooking.referenceLinks && (
                    <div>
                      <p className="font-medium mb-1">Reference Links:</p>
                      <p className="text-muted-foreground">{selectedBooking.referenceLinks}</p>
                    </div>
                  )}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-3">Design Preferences</h4>
                <div className="bg-muted/30 p-4 rounded-lg space-y-2 text-sm">
                  <p><span className="font-medium">Style:</span> {selectedBooking.designStyle}</p>
                  {selectedBooking.colors && <p><span className="font-medium">Colors:</span> {selectedBooking.colors}</p>}
                  {selectedBooking.inspirationLinks && (
                    <div>
                      <p className="font-medium mb-1 mt-2">Inspiration Links:</p>
                      <p className="text-muted-foreground whitespace-pre-wrap">{selectedBooking.inspirationLinks}</p>
                    </div>
                  )}
                </div>
              </div>

            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
