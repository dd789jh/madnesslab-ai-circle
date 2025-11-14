import { useState } from "react";
import ClassCard from "./ClassCard";
import BookingForm from "./BookingForm";
import { Class } from "@/types/booking";
import { mockClasses } from "@/data/mockClasses";

const ScheduleList = () => {
  const [selectedClass, setSelectedClass] = useState<Class | null>(null);
  const [bookingOpen, setBookingOpen] = useState(false);

  const handleBook = (classData: Class) => {
    setSelectedClass(classData);
    setBookingOpen(true);
  };

  // Sort classes by date
  const sortedClasses = [...mockClasses].sort((a, b) => a.dateTime.getTime() - b.dateTime.getTime());

  return (
    <>
      <div className="grid gap-6 md:grid-cols-2">
        {sortedClasses.map((classData) => (
          <ClassCard
            key={classData.id}
            classData={classData}
            onBook={handleBook}
          />
        ))}
      </div>

      <BookingForm
        open={bookingOpen}
        onOpenChange={setBookingOpen}
        classData={selectedClass}
      />
    </>
  );
};

export default ScheduleList;
