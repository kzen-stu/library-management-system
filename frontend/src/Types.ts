export interface Author {
  id?: number;
  name: string;
  email: string;
  bio?: string;
}

export interface Book {
  id?: number;
  title: string;
  isbn: string;
  author: number;
  author_name?: string;
  published_date: string;
  available_copies: number;
}

export interface Member {
  id?: number;
  first_name: string;
  last_name: string;
  email: string;
  membership_date?: string;
}

export interface Borrowing {
  id?: number;
  member: number;
  member_name?: string;
  book: number;
  book_title?: string;
  borrow_date: string;
  return_date?: string;
  returned?: boolean;
}