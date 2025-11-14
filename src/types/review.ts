export interface Review {
  id: string;
  studentName: string;
  studentNameEn: string;
  avatar?: string;
  role: string;
  roleEn: string;
  classId: string;
  className: string;
  classNameEn: string;
  rating: number;
  content: string;
  contentEn: string;
  achievement?: string;
  achievementEn?: string;
  date: Date;
  featured?: boolean;
}
