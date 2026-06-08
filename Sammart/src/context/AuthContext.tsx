import { createContext, useContext, useState, useCallback, type ReactNode } from "react";

export interface Address {
  id: string;
  label: string;
  name: string;
  phone: string;
  line: string;
  city: string;
  pincode: string;
  isDefault: boolean;
}

export interface User {
  name: string;
  phone: string;
  email: string;
  avatar: string;
  walletBalance: number;
  referralCode: string;
  totalOrders: number;
  totalSaved: number;
  joinedDate: string;
  addresses: Address[];
}

interface AuthContextType {
  user: User | null;
  isLoggedIn: boolean;
  login: (phone: string, name?: string) => void;
  logout: () => void;
  updateUser: (patch: Partial<User>) => void;
  addAddress: (address: Omit<Address, "id">) => void;
  removeAddress: (id: string) => void;
  setDefaultAddress: (id: string) => void;
  loginModalOpen: boolean;
  setLoginModalOpen: (open: boolean) => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

const MOCK_USERS: Record<string, User> = {
  "9876543210": {
    name: "Rahul Sharma",
    phone: "9876543210",
    email: "rahul.sharma@gmail.com",
    avatar: "RS",
    walletBalance: 125,
    referralCode: "RAHUL100",
    totalOrders: 14,
    totalSaved: 386,
    joinedDate: "Jan 2025",
    addresses: [
      {
        id: "addr1",
        label: "Home",
        name: "Rahul Sharma",
        phone: "9876543210",
        line: "Flat 4B, Sunshine Apts, Andheri West",
        city: "Mumbai",
        pincode: "400053",
        isDefault: true,
      },
      {
        id: "addr2",
        label: "Office",
        name: "Rahul Sharma",
        phone: "9876543210",
        line: "WeWork, BKC, Bandra Kurla Complex",
        city: "Mumbai",
        pincode: "400051",
        isDefault: false,
      },
    ],
  },
};

function makeUser(phone: string, name: string): User {
  const initials = name
    .split(" ")
    .map(w => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
  return {
    name,
    phone,
    email: "",
    avatar: initials || phone.slice(-2),
    walletBalance: 50,
    referralCode: `SAM${phone.slice(-4)}`,
    totalOrders: 0,
    totalSaved: 0,
    joinedDate: "May 2026",
    addresses: [],
  };
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loginModalOpen, setLoginModalOpen] = useState(false);

  const login = useCallback((phone: string, name = "") => {
    const existing = MOCK_USERS[phone];
    if (existing) {
      setUser(existing);
    } else {
      setUser(makeUser(phone, name || `User ${phone.slice(-4)}`));
    }
    setLoginModalOpen(false);
  }, []);

  const logout = useCallback(() => {
    setUser(null);
  }, []);

  const updateUser = useCallback((patch: Partial<User>) => {
    setUser(prev => prev ? { ...prev, ...patch } : null);
  }, []);

  const addAddress = useCallback((addr: Omit<Address, "id">) => {
    const newAddr: Address = { ...addr, id: `addr_${Date.now()}` };
    setUser(prev => {
      if (!prev) return null;
      const addresses = addr.isDefault
        ? [...prev.addresses.map(a => ({ ...a, isDefault: false })), newAddr]
        : [...prev.addresses, newAddr];
      return { ...prev, addresses };
    });
  }, []);

  const removeAddress = useCallback((id: string) => {
    setUser(prev => prev ? { ...prev, addresses: prev.addresses.filter(a => a.id !== id) } : null);
  }, []);

  const setDefaultAddress = useCallback((id: string) => {
    setUser(prev => {
      if (!prev) return null;
      return {
        ...prev,
        addresses: prev.addresses.map(a => ({ ...a, isDefault: a.id === id })),
      };
    });
  }, []);

  return (
    <AuthContext.Provider value={{
      user,
      isLoggedIn: !!user,
      login,
      logout,
      updateUser,
      addAddress,
      removeAddress,
      setDefaultAddress,
      loginModalOpen,
      setLoginModalOpen,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
