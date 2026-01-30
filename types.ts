
export enum UserRole {
  TEACHER = 'TEACHER',
  STUDENT = 'STUDENT'
}

export interface User {
  id: string;
  username: string;
  email: string;
  role: UserRole;
  member_id: string;
}

export interface AuthResponse {
  access: string;
  refresh: string;
  user: User;
}

export interface Book {
  id: string;
  title: string;
  author: string;
  isbn: string;
  barcode_id: string;
  total_copies: number;
  available_copies: number;
  cover_url?: string;
  description?: string;
}

export interface IssuedBook {
  id: string;
  book_id: string;
  book_title: string;
  student_id: string;
  student_name: string;
  issue_date: string;
  due_date: string;
  return_date?: string;
  fine_amount: number;
  status: 'ISSUED' | 'RETURNED' | 'OVERDUE';
}

export interface DashboardStats {
  totalBooks: number;
  issuedBooks: number;
  totalMembers: number;
  overdueFines: number;
}

export interface IssueRequest {
  member_id: string;
  book_barcode: string;
}
