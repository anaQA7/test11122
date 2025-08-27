import React from "react";
import { motion } from "framer-motion";
import { Check, X, Edit } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

interface ReservationDetails {
  name: string;
  email: string;
  phone: string;
  date: Date;
  time: string;
  partySize: number;
  tableNumber: number;
  specialRequests?: string;
}

interface ConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  onEdit: () => void;
  onCancel: () => void;
  reservationDetails: ReservationDetails;
}

const ConfirmationModal = ({
  isOpen = true,
  onClose = () => {},
  onConfirm = () => {},
  onEdit = () => {},
  onCancel = () => {},
  reservationDetails = {
    name: "John Doe",
    email: "john@example.com",
    phone: "(555) 123-4567",
    date: new Date(),
    time: "7:00 PM",
    partySize: 4,
    tableNumber: 12,
    specialRequests: "Window seat preferred",
  },
}: ConfirmationModalProps) => {
  const formatDate = (date: Date) => {
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-white max-w-md mx-auto rounded-lg overflow-hidden">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-center">
            Confirm Your Reservation
          </DialogTitle>
        </DialogHeader>

        <div className="p-4 space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-slate-50 p-4 rounded-md"
          >
            <h3 className="font-semibold text-lg mb-2">Reservation Details</h3>

            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Name:</span>
                <span className="font-medium">{reservationDetails.name}</span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-500">Date:</span>
                <span className="font-medium">
                  {formatDate(reservationDetails.date)}
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-500">Time:</span>
                <span className="font-medium">{reservationDetails.time}</span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-500">Party Size:</span>
                <span className="font-medium">
                  {reservationDetails.partySize} people
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-500">Table:</span>
                <span className="font-medium">
                  #{reservationDetails.tableNumber}
                </span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-slate-50 p-4 rounded-md"
          >
            <h3 className="font-semibold text-lg mb-2">Contact Information</h3>

            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Email:</span>
                <span className="font-medium">{reservationDetails.email}</span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-500">Phone:</span>
                <span className="font-medium">{reservationDetails.phone}</span>
              </div>
            </div>
          </motion.div>

          {reservationDetails.specialRequests && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-slate-50 p-4 rounded-md"
            >
              <h3 className="font-semibold text-lg mb-2">Special Requests</h3>
              <p className="text-sm">{reservationDetails.specialRequests}</p>
            </motion.div>
          )}
        </div>

        <Separator />

        <DialogFooter className="flex flex-col sm:flex-row sm:justify-between gap-2 p-4">
          <div className="flex gap-2">
            <Button
              variant="outline"
              onClick={onEdit}
              className="flex-1 sm:flex-none"
            >
              <Edit className="mr-2 h-4 w-4" />
              Edit
            </Button>
            <Button
              variant="destructive"
              onClick={onCancel}
              className="flex-1 sm:flex-none"
            >
              <X className="mr-2 h-4 w-4" />
              Cancel
            </Button>
          </div>
          <Button
            onClick={onConfirm}
            className="bg-green-600 hover:bg-green-700 flex-1 sm:flex-none"
          >
            <Check className="mr-2 h-4 w-4" />
            Confirm Reservation
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default ConfirmationModal;
