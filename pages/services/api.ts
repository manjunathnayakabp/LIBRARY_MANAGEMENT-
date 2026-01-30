
import { User, UserRole, AuthResponse, Book, IssuedBook, IssueRequest, DashboardStats } from '../../types';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

class ApiService {
  async login(username: string, role: UserRole, password: string = 'password'): Promise<AuthResponse> {
    try {
      const response = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password, role })
      });

      if (!response.ok) {
        throw new Error('Login failed');
      }

      const data = await response.json();
      this.setToken(data.access);
      return data;
    } catch (error) {
      throw error;
    }
  }

  async register(username: string, email: string, password: string, role: UserRole, firstName: string, lastName: string): Promise<AuthResponse> {
    try {
      const response = await fetch(`${API_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, email, password, role, first_name: firstName, last_name: lastName })
      });

      if (!response.ok) {
        throw new Error('Registration failed');
      }

      const data = await response.json();
      this.setToken(data.access);
      return data;
    } catch (error) {
      throw error;
    }
  }

  async getProfile(): Promise<User> {
    try {
      const response = await fetch(`${API_URL}/auth/profile`, {
        headers: { 'Authorization': `Bearer ${this.getToken()}` }
      });

      if (!response.ok) {
        throw new Error('Failed to fetch profile');
      }

      return await response.json();
    } catch (error) {
      throw error;
    }
  }

  async getDashboardStats(): Promise<DashboardStats & { availableBooks: number }> {
    try {
      const response = await fetch(`${API_URL}/dashboard-stats`, {
        headers: { 'Authorization': `Bearer ${this.getToken()}` }
      });

      if (!response.ok) {
        throw new Error('Failed to fetch stats');
      }

      return await response.json();
    } catch (error) {
      throw error;
    }
  }

  async getStudentHistory(memberId: string): Promise<IssuedBook[]> {
    try {
      const response = await fetch(`${API_URL}/transactions/student/${memberId}`, {
        headers: { 'Authorization': `Bearer ${this.getToken()}` }
      });

      if (!response.ok) {
        throw new Error('Failed to fetch history');
      }

      return await response.json();
    } catch (error) {
      throw error;
    }
  }

  async searchMembers(query: string): Promise<{name: string, id: string, email: string}[]> {
    try {
      const response = await fetch(`${API_URL}/members/search?query=${encodeURIComponent(query)}`, {
        headers: { 'Authorization': `Bearer ${this.getToken()}` }
      });

      if (!response.ok) {
        throw new Error('Failed to search members');
      }

      const members = await response.json();
      return members.map((m: any) => ({
        name: `${m.first_name || ''} ${m.last_name || ''}`.trim() || m.username,
        id: m._id,
        email: m.email
      }));
    } catch (error) {
      throw error;
    }
  }

  async issueBook(payload: IssueRequest): Promise<{ message: string }> {
    try {
      const response = await fetch(`${API_URL}/transactions/issue`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.getToken()}`
        },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Issue failed');
      }

      return await response.json();
    } catch (error) {
      throw error;
    }
  }

  async returnBook(barcode: string): Promise<{ message: string, fine: number }> {
    try {
      const response = await fetch(`${API_URL}/transactions/return`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.getToken()}`
        },
        body: JSON.stringify({ barcode })
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Return failed');
      }

      return await response.json();
    } catch (error) {
      throw error;
    }
  }

  async getBooks(): Promise<Book[]> {
    try {
      const response = await fetch(`${API_URL}/books`, {
        headers: { 'Authorization': `Bearer ${this.getToken()}` }
      });

      if (!response.ok) {
        throw new Error('Failed to fetch books');
      }

      return await response.json();
    } catch (error) {
      throw error;
    }
  }

  async searchBooks(query: string): Promise<Book[]> {
    try {
      const response = await fetch(`${API_URL}/books/search?query=${encodeURIComponent(query)}`, {
        headers: { 'Authorization': `Bearer ${this.getToken()}` }
      });

      if (!response.ok) {
        throw new Error('Failed to search books');
      }

      return await response.json();
    } catch (error) {
      throw error;
    }
  }

  async getTransactions(): Promise<IssuedBook[]> {
    try {
      const response = await fetch(`${API_URL}/transactions/transactions`, {
        headers: { 'Authorization': `Bearer ${this.getToken()}` }
      });

      if (!response.ok) {
        throw new Error('Failed to fetch transactions');
      }

      return await response.json();
    } catch (error) {
      throw error;
    }
  }

  setToken(token: string) {
    localStorage.setItem('token', token);
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('current_user');
  }
}

export const api = new ApiService();

