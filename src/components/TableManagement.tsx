import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface TableProps {
  id: number;
  name: string;
  capacity: number;
  status: "available" | "occupied" | "reserved";
  shape: "round" | "square" | "rectangle";
  position: { x: number; y: number };
}

interface TableManagementProps {
  tables?: TableProps[];
  onTableSelect?: (tableId: number) => void;
  selectedDate?: Date;
  selectedTime?: string;
}

const TableManagement = ({
  tables = defaultTables,
  onTableSelect = () => {},
  selectedDate = new Date(),
  selectedTime = "7:00 PM",
}: TableManagementProps) => {
  const [selectedTable, setSelectedTable] = useState<TableProps | null>(null);
  const [showTableDetails, setShowTableDetails] = useState(false);

  const handleTableClick = (table: TableProps) => {
    if (table.status === "available") {
      setSelectedTable(table);
      setShowTableDetails(true);
    }
  };

  const handleTableSelect = () => {
    if (selectedTable) {
      onTableSelect(selectedTable.id);
      setShowTableDetails(false);
    }
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <Card className="w-full bg-white">
      <CardHeader>
        <CardTitle className="text-xl font-bold">Table Selection</CardTitle>
        <div className="text-sm text-muted-foreground">
          {formatDate(selectedDate)} at {selectedTime}
        </div>
      </CardHeader>
      <CardContent>
        <div className="mb-4 flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="h-4 w-4 rounded-full bg-green-500"></div>
            <span className="text-sm">Available</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-4 w-4 rounded-full bg-red-500"></div>
            <span className="text-sm">Occupied</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-4 w-4 rounded-full bg-amber-500"></div>
            <span className="text-sm">Reserved</span>
          </div>
        </div>

        <div className="relative h-[500px] w-full border border-dashed border-gray-300 bg-gray-50 p-4">
          {/* Restaurant layout */}
          <div className="absolute left-1/2 top-0 h-20 w-40 -translate-x-1/2 border-2 border-gray-400 bg-gray-200">
            <div className="flex h-full items-center justify-center text-sm font-medium text-gray-500">
              Entrance
            </div>
          </div>

          {/* Tables */}
          {tables.map((table) => (
            <TooltipProvider key={table.id}>
              <Tooltip>
                <TooltipTrigger asChild>
                  <div
                    className={`absolute flex cursor-pointer items-center justify-center border-2 ${getTableStyles(
                      table,
                    )}`}
                    style={{
                      left: `${table.position.x}%`,
                      top: `${table.position.y}%`,
                      width: getTableDimensions(table).width,
                      height: getTableDimensions(table).height,
                      transform: "translate(-50%, -50%)",
                      borderRadius: table.shape === "round" ? "50%" : "4px",
                    }}
                    onClick={() => handleTableClick(table)}
                  >
                    <span className="font-medium text-white">{table.name}</span>
                  </div>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Table {table.name}</p>
                  <p>Capacity: {table.capacity} people</p>
                  <p className="capitalize">Status: {table.status}</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          ))}
        </div>
      </CardContent>

      <Dialog open={showTableDetails} onOpenChange={setShowTableDetails}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Table Details</DialogTitle>
            <DialogDescription>
              {selectedTable && (
                <div className="mt-4 space-y-4">
                  <div>
                    <h3 className="font-medium">Table {selectedTable.name}</h3>
                    <p>Capacity: {selectedTable.capacity} people</p>
                    <p className="capitalize">
                      Status: <Badge>{selectedTable.status}</Badge>
                    </p>
                  </div>
                  <div className="pt-4">
                    <p>
                      Would you like to select this table for your reservation?
                    </p>
                    <div className="mt-4 flex justify-end gap-3">
                      <Button
                        variant="outline"
                        onClick={() => setShowTableDetails(false)}
                      >
                        Cancel
                      </Button>
                      <Button onClick={handleTableSelect}>Select Table</Button>
                    </div>
                  </div>
                </div>
              )}
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </Card>
  );
};

const getTableStyles = (table: TableProps) => {
  switch (table.status) {
    case "available":
      return "border-green-500 bg-green-500 hover:bg-green-600";
    case "occupied":
      return "border-red-500 bg-red-500 cursor-not-allowed";
    case "reserved":
      return "border-amber-500 bg-amber-500 cursor-not-allowed";
    default:
      return "border-gray-500 bg-gray-500";
  }
};

const getTableDimensions = (table: TableProps) => {
  switch (table.shape) {
    case "round":
      return { width: "60px", height: "60px" };
    case "square":
      return { width: "60px", height: "60px" };
    case "rectangle":
      return { width: "80px", height: "60px" };
    default:
      return { width: "60px", height: "60px" };
  }
};

// Default tables for demonstration
const defaultTables: TableProps[] = [
  {
    id: 1,
    name: "1",
    capacity: 2,
    status: "available",
    shape: "round",
    position: { x: 20, y: 30 },
  },
  {
    id: 2,
    name: "2",
    capacity: 2,
    status: "occupied",
    shape: "round",
    position: { x: 20, y: 50 },
  },
  {
    id: 3,
    name: "3",
    capacity: 4,
    status: "available",
    shape: "square",
    position: { x: 40, y: 30 },
  },
  {
    id: 4,
    name: "4",
    capacity: 4,
    status: "reserved",
    shape: "square",
    position: { x: 40, y: 50 },
  },
  {
    id: 5,
    name: "5",
    capacity: 6,
    status: "available",
    shape: "rectangle",
    position: { x: 60, y: 30 },
  },
  {
    id: 6,
    name: "6",
    capacity: 6,
    status: "occupied",
    shape: "rectangle",
    position: { x: 60, y: 50 },
  },
  {
    id: 7,
    name: "7",
    capacity: 8,
    status: "available",
    shape: "rectangle",
    position: { x: 80, y: 30 },
  },
  {
    id: 8,
    name: "8",
    capacity: 8,
    status: "reserved",
    shape: "rectangle",
    position: { x: 80, y: 50 },
  },
  {
    id: 9,
    name: "9",
    capacity: 4,
    status: "available",
    shape: "round",
    position: { x: 30, y: 70 },
  },
  {
    id: 10,
    name: "10",
    capacity: 4,
    status: "occupied",
    shape: "round",
    position: { x: 50, y: 70 },
  },
  {
    id: 11,
    name: "11",
    capacity: 4,
    status: "available",
    shape: "round",
    position: { x: 70, y: 70 },
  },
];

export default TableManagement;
