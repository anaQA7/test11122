import React, { useState } from "react";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { ChevronLeft, ChevronRight, Clock } from "lucide-react";

interface TimeSlot {
  time: string;
  available: boolean;
}

interface ReservationCalendarProps {
  onDateSelect?: (date: Date) => void;
  onTimeSelect?: (time: string) => void;
  availableDates?: Date[];
}

const ReservationCalendar = ({
  onDateSelect = () => {},
  onTimeSelect = () => {},
  availableDates = [new Date()],
}: ReservationCalendarProps) => {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(
    new Date(),
  );
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  // Mock data for available time slots
  const timeSlots: TimeSlot[] = [
    { time: "11:00 AM", available: true },
    { time: "11:30 AM", available: true },
    { time: "12:00 PM", available: false },
    { time: "12:30 PM", available: true },
    { time: "1:00 PM", available: true },
    { time: "1:30 PM", available: false },
    { time: "2:00 PM", available: true },
    { time: "5:00 PM", available: true },
    { time: "5:30 PM", available: true },
    { time: "6:00 PM", available: false },
    { time: "6:30 PM", available: true },
    { time: "7:00 PM", available: false },
    { time: "7:30 PM", available: true },
    { time: "8:00 PM", available: true },
    { time: "8:30 PM", available: true },
    { time: "9:00 PM", available: true },
  ];

  const handleDateSelect = (date: Date | undefined) => {
    setSelectedDate(date);
    setSelectedTime(null);
    if (date) {
      onDateSelect(date);
    }
  };

  const handleTimeSelect = (time: string) => {
    setSelectedTime(time);
    onTimeSelect(time);
  };

  // Function to determine if a date should be disabled
  const isDateDisabled = (date: Date) => {
    // Disable dates in the past
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (date < today) return true;

    // Check if date is in available dates
    return !availableDates.some(
      (availableDate) =>
        availableDate.getDate() === date.getDate() &&
        availableDate.getMonth() === date.getMonth() &&
        availableDate.getFullYear() === date.getFullYear(),
    );
  };

  return (
    <Card className="w-full max-w-md bg-white shadow-md">
      <CardHeader className="pb-2">
        <CardTitle className="text-xl font-bold text-center">
          Select Date & Time
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="mb-4">
          <Calendar
            mode="single"
            selected={selectedDate}
            onSelect={handleDateSelect}
            disabled={isDateDisabled}
            className="rounded-md border"
          />
        </div>

        {selectedDate && (
          <div className="mt-4">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-md font-medium">
                Available Times for {format(selectedDate, "MMMM d, yyyy")}
              </h3>
            </div>
            <div className="grid grid-cols-3 gap-2 mt-2">
              {timeSlots.map((slot, index) => (
                <Button
                  key={index}
                  variant={selectedTime === slot.time ? "default" : "outline"}
                  className={`flex items-center justify-center ${!slot.available ? "opacity-50 cursor-not-allowed" : ""}`}
                  disabled={!slot.available}
                  onClick={() => handleTimeSelect(slot.time)}
                >
                  <Clock className="mr-1 h-4 w-4" />
                  {slot.time}
                </Button>
              ))}
            </div>
            <div className="flex items-center justify-between mt-4">
              <div className="flex items-center space-x-2">
                <Badge
                  variant="outline"
                  className="bg-green-100 text-green-800 border-green-300"
                >
                  Available
                </Badge>
                <Badge
                  variant="outline"
                  className="bg-gray-100 text-gray-500 border-gray-300 opacity-50"
                >
                  Unavailable
                </Badge>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default ReservationCalendar;
