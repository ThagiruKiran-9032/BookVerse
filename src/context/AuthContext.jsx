import { createContext, useState, useEffect } from 'react';

export const AuthContext = createContext(null);

const DEMO_USER = {
  name: 'Admin User',
  email: 'admin@bookverse.com',
  password: 'admin123',
  createdAt: new Date().toISOString(),
};

export function AuthProvider({ children }) {
  // Registered users list
  const [registeredUsers, setRegisteredUsers] = useState(() => {
    const savedUsers = localStorage.getItem('bookverse_registered_users');
    if (savedUsers) {
      const parsed = JSON.parse(savedUsers);
      return parsed.map((u) => ({
        ...u,
        createdAt: u.createdAt || new Date().toISOString(),
      }));
    }
    return [DEMO_USER];
  });

  // Logged-in user session
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('bookverse_user');
    if (savedUser) {
      const parsed = JSON.parse(savedUser);
      return {
        ...parsed,
        createdAt: parsed.createdAt || new Date().toISOString(),
      };
    }
    return null;
  });

  // Favorites list state with ISO timestamps
  const [favorites, setFavorites] = useState(() => {
    const savedFavs = localStorage.getItem('bookverse_favorites');
    return savedFavs ? JSON.parse(savedFavs) : [];
  });

  useEffect(() => {
    localStorage.setItem('bookverse_registered_users', JSON.stringify(registeredUsers));
  }, [registeredUsers]);

  useEffect(() => {
    if (user) {
      localStorage.setItem('bookverse_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('bookverse_user');
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem('bookverse_favorites', JSON.stringify(favorites));
  }, [favorites]);

  const register = ({ name, email, password }) => {
    const existing = registeredUsers.find(
      (u) => u.email.toLowerCase() === email.toLowerCase()
    );

    if (existing) {
      return { success: false, message: 'An account with this email already exists.' };
    }

    const newUser = {
      name,
      email,
      password,
      createdAt: new Date().toISOString(),
    };
    setRegisteredUsers((prev) => [...prev, newUser]);
    return { success: true };
  };

  const login = (email, password) => {
    const foundUser = registeredUsers.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );

    if (foundUser) {
      const userData = {
        name: foundUser.name,
        email: foundUser.email,
        createdAt: foundUser.createdAt || new Date().toISOString(),
      };
      setUser(userData);
      return { success: true };
    }

    return { success: false, message: 'Invalid email or password.' };
  };

  const logout = () => {
    setUser(null);
  };

  // Toggle favorite with timestamp
  const toggleFavorite = (book) => {
    setFavorites((prevFavorites) => {
      const exists = prevFavorites.some((fav) => fav.id === book.id);
      if (exists) {
        return prevFavorites.filter((fav) => fav.id !== book.id);
      } else {
        const favoritedBook = {
          ...book,
          addedAt: new Date().toISOString(),
        };
        return [...prevFavorites, favoritedBook];
      }
    });
  };

  const isFavorite = (bookId) => {
    return favorites.some((fav) => fav.id === bookId);
  };

  const value = {
    user,
    isAuthenticated: !!user,
    register,
    login,
    logout,
    favorites,
    toggleFavorite,
    isFavorite,
    favoritesCount: favorites.length,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
