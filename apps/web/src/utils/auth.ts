// Authentication utility functions - localStorage only (no backend)

export interface User {
  _id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  address?: {
    street?: string;
    city?: string;
    state?: string;
    zipCode?: string;
    country?: string;
  };
}

export const auth = {
  // Get stored token
  getToken(): string | null {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem('token');
  },

  // Get stored user data
  getUser(): User | null {
    if (typeof window === 'undefined') return null;
    const userStr = localStorage.getItem('user');
    if (!userStr) return null;
    try {
      return JSON.parse(userStr);
    } catch {
      return null;
    }
  },

  // Check if user is authenticated
  isAuthenticated(): boolean {
    return !!this.getToken() && !!this.getUser();
  },

  // Store authentication data
  setAuth(token: string, user: User): void {
    if (typeof window === 'undefined') return;
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
  },

  // Login with email and password (localStorage only)
  async login(email: string, password: string): Promise<{ success: boolean; user?: User; token?: string; error?: string }> {
    try {
      // Get stored users from localStorage
      const usersStr = localStorage.getItem('furniture-users');
      const users = usersStr ? JSON.parse(usersStr) : [];
      
      // Find user by email
      const user = users.find((u: any) => u.email === email);
      
      if (!user) {
        return { success: false, error: 'User not found' };
      }
      
      if (user.password !== password) {
        return { success: false, error: 'Invalid password' };
      }
      
      // Generate a simple token
      const token = `token_${user._id}_${Date.now()}`;
      
      // Remove password from user object before storing
      const { password: _, ...userWithoutPassword } = user;
      
      this.setAuth(token, userWithoutPassword);
      
      return { success: true, user: userWithoutPassword, token };
    } catch (error) {
      return { success: false, error: 'Login failed' };
    }
  },

  // Register new user (localStorage only)
  async register(userData: { email: string; password: string; firstName: string; lastName: string; phone?: string }): Promise<{ success: boolean; user?: User; token?: string; error?: string }> {
    try {
      // Get stored users from localStorage
      const usersStr = localStorage.getItem('furniture-users');
      const users = usersStr ? JSON.parse(usersStr) : [];
      
      // Check if user already exists
      const existingUser = users.find((u: any) => u.email === userData.email);
      if (existingUser) {
        return { success: false, error: 'User already exists' };
      }
      
      // Create new user
      const newUser = {
        _id: `user_${Date.now()}_${Math.random().toString(36).substring(2, 11)}`,
        email: userData.email,
        password: userData.password,
        firstName: userData.firstName,
        lastName: userData.lastName,
        phone: userData.phone,
        createdAt: new Date().toISOString()
      };
      
      // Add to users array
      users.push(newUser);
      localStorage.setItem('furniture-users', JSON.stringify(users));
      
      // Generate token
      const token = `token_${newUser._id}_${Date.now()}`;
      
      // Remove password from user object before storing
      const { password: _, ...userWithoutPassword } = newUser;
      
      this.setAuth(token, userWithoutPassword);
      
      return { success: true, user: userWithoutPassword, token };
    } catch (error) {
      return { success: false, error: 'Registration failed' };
    }
  },

  // Clear authentication data (logout)
  clearAuth(): void {
    if (typeof window === 'undefined') return;
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },

  // Logout and redirect
  logout(): void {
    this.clearAuth();
    window.location.href = '/login';
  }
};
