import { useState } from "react";
import { Calendar } from "@/components/ui/calendar";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import ClassCard from "./ClassCard";
import BookingForm from "./BookingForm";
import { Class } from "@/types/booking";
import { mockClasses } from "@/data/mockClasses";
import { useLanguage } from "@/contexts/LanguageContext";
import { format, isSameDay } from "date-fns";

const CalendarView = () => {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [selectedClass, setSelectedClass] = useState<Class | null>(null);
  const [bookingOpen, setBookingOpen] = useState(false);
  const { t } = useLanguage();

  const handleBook = (classData: Class) => {
    setSelectedClass(classData);
    setBookingOpen(true);
  };

  // Get classes for selected date
  const classesOnDate = selectedDate
    ? mockClasses.filter((cls) => isSameDay(cls.dateTime, selectedDate))
    : [];

  // Get dates that have classes
  const datesWithClasses = mockClasses.map((cls) => cls.dateTime);

  return (
    <>
      <div className="grid gap-6 lg:grid-cols-[350px_1fr]">
        <Card className="p-4 h-fit">
          <Calendar
            mode="single"
            selected={selectedDate}
            onSelect={setSelectedDate}
            className="rounded-md"
            modifiers={{
              hasClass: datesWithClasses,
            }}
            modifiersStyles={{
              hasClass: {
                fontWeight: 'bold',
                textDecoration: 'underline',
                color: 'hsl(var(--primary))',
              },
            }}
          />
          <div className="mt-4 p-3 bg-muted/50 rounded-md text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-primary"></div>
              <span>{t('有课程的日期', 'Dates with classes')}</span>
            </div>
          </div>
        </Card>

        <div>
          {selectedDate ? (
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-bold mb-2">
                  {format(selectedDate, 'MMMM dd, yyyy')}
                </h3>
                <Badge variant="outline">
                  {classesOnDate.length} {t('场课程', 'classes')}
                </Badge>
              </div>

              {classesOnDate.length > 0 ? (
                <div className="space-y-4">
                  {classesOnDate.map((classData) => (
                    <ClassCard
                      key={classData.id}
                      classData={classData}
                      onBook={handleBook}
                    />
                  ))}
                </div>
              ) : (
                <Card className="p-12 text-center">
                  <p className="text-muted-foreground">
                    {t('这天没有课程安排', 'No classes scheduled for this day')}
                  </p>
                  <Button
                    variant="outline"
                    className="mt-4"
                    onClick={() => setSelectedDate(datesWithClasses[0])}
                  >
                    {t('查看最近的课程', 'View upcoming classes')}
                  </Button>
                </Card>
              )}
            </div>
          ) : (
            <Card className="p-12 text-center">
              <p className="text-muted-foreground">
                {t('请选择一个日期查看课程', 'Select a date to view classes')}
              </p>
            </Card>
          )}
        </div>
      </div>

      <BookingForm
        open={bookingOpen}
        onOpenChange={setBookingOpen}
        classData={selectedClass}
      />
    </>
  );
};

export default CalendarView;
