export type ClassMode = 'online' | 'offline';
export type PaymentStatus = 'pending' | 'paid' | 'failed';

export interface Class {
  id: string;
  title: string;
  titleEn: string;
  description: string;
  descriptionEn: string;
  dateTime: Date;
  duration: number; // in minutes
  mode: ClassMode;
  price: number;
  capacity: number;
  remainingSlots: number;
  image?: string;
  logos?: string[]; // Tool/platform logos to display
  tags?: {
    label: string;
    labelEn: string;
    variant?: 'default' | 'secondary' | 'destructive' | 'outline';
  }[];
}

export interface Booking {
  id: string;
  name: string;
  email: string;
  phone: string;
  classId: string;
  className: string;
  classDateTime: Date;
  paymentStatus: PaymentStatus;
  notes?: string;
  createdAt: Date;
}

export interface BookingFormData {
  name: string;
  email: string;
  phone: string;
  notes?: string;
}
