import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import ReservationCalendar from "./ReservationCalendar";
import ReservationForm from "./ReservationForm";
import TableManagement from "./TableManagement";
import ConfirmationModal from "./ConfirmationModal";

interface Reservation {
  id?: string;
  partySize: number;
  date: Date;
  time: string;
  name: string;
  email: string;
  phone: string;
  specialRequests?: string;
  tableId?: string;
}

export default function Home() {
  const [activeTab, setActiveTab] = useState("calendar");
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(
    new Date(),
  );
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [reservation, setReservation] = useState<Partial<Reservation>>({
    partySize: 2,
    date: new Date(),
  });
  const [showConfirmation, setShowConfirmation] = useState(false);

  const handleDateSelect = (date: Date | undefined) => {
    setSelectedDate(date);
    if (date) {
      setReservation((prev) => ({ ...prev, date }));
    }
  };

  const handleTimeSelect = (time: string) => {
    setSelectedTime(time);
    setReservation((prev) => ({ ...prev, time }));
    setActiveTab("form");
  };

  const handleFormSubmit = (formData: Partial<Reservation>) => {
    setReservation((prev) => ({ ...prev, ...formData }));
    setActiveTab("tables");
  };

  const handleTableSelect = (tableId: string) => {
    setReservation((prev) => ({ ...prev, tableId }));
    setShowConfirmation(true);
  };

  const handleConfirm = () => {
    // Here you would typically send the reservation to your backend
    console.log("Reservation confirmed:", reservation);
    setShowConfirmation(false);
    // Reset form or show success message
  };

  const handleEdit = () => {
    setShowConfirmation(false);
    setActiveTab("form");
  };

  const handleCancel = () => {
    setShowConfirmation(false);
  };

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <header className="mb-8 text-center">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          Restaurant Reservation System
        </h1>
        <p className="mt-2 text-muted-foreground">Book your table with ease</p>
      </header>
      <Card className="mx-auto max-w-6xl bg-[green]">
        <CardContent className="p-6">
          <Tabs
            value={activeTab}
            onValueChange={setActiveTab}
            className="w-full"
          >
            <TabsList className="grid w-full grid-cols-3 mb-8">
              <TabsTrigger value="calendar">Select Date & Time</TabsTrigger>
              <TabsTrigger value="form" disabled={!selectedTime}>
                Reservation Details
              </TabsTrigger>
              <TabsTrigger value="tables" disabled={!reservation.name}>
                Select Table
              </TabsTrigger>
            </TabsList>

            <TabsContent value="calendar" className="space-y-6">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h2 className="text-xl font-semibold mb-4">Select a Date</h2>
                  <ReservationCalendar
                    selectedDate={selectedDate}
                    onDateSelect={handleDateSelect}
                  />
                </div>

                <div>
                  <h2 className="text-xl font-semibold mb-4">
                    Available Time Slots
                  </h2>
                  {selectedDate ? (
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {[
                        "17:00",
                        "17:30",
                        "18:00",
                        "18:30",
                        "19:00",
                        "19:30",
                        "20:00",
                        "20:30",
                        "21:00",
                      ].map((time) => (
                        <button
                          key={time}
                          onClick={() => handleTimeSelect(time)}
                          className={`p-3 rounded-md border ${selectedTime === time ? "bg-primary text-primary-foreground" : "hover:bg-accent"}`}
                        >
                          {time}
                        </button>
                      ))}
                    </div>
                  ) : (
                    <p className="text-muted-foreground">
                      Please select a date first
                    </p>
                  )}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="form">
              <ReservationForm
                initialData={reservation}
                onSubmit={handleFormSubmit}
              />
            </TabsContent>

            <TabsContent value="tables">
              <TableManagement
                reservation={reservation}
                onTableSelect={handleTableSelect}
              />
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
      {showConfirmation && (
        <ConfirmationModal
          reservation={reservation as Reservation}
          onConfirm={handleConfirm}
          onEdit={handleEdit}
          onCancel={handleCancel}
          open={showConfirmation}
        />
      )}
    </div>
  );
}
