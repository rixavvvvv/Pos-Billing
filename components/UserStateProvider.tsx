'use client';

import { createContext, useContext, useEffect, useState, ReactNode } from 'react';

type User = {
    id: string;
    email: string;
    role: 'CASHIER' | 'MANAGER';
    isActive: boolean;
};

type UserContextType = {
    user: User | null;
    setUser: (user: User | null) => void;
    refreshUser: () => Promise<void>;
    isLoading: boolean;
};

const UserContext = createContext<UserContextType | undefined>(undefined);

export function useUser() {
    const context = useContext(UserContext);
    if (context === undefined) {
        throw new Error('useUser must be used within a UserStateProvider');
    }
    return context;
}

export default function UserStateProvider({
    children,
    initialUser
}: {
    children: ReactNode;
    initialUser: User | null;
}) {
    const [user, setUser] = useState<User | null>(initialUser);
    const [isLoading, setIsLoading] = useState(false);

    const refreshUser = async () => {
        try {
            setIsLoading(true);
            const response = await fetch('/api/auth/me', { credentials: 'include' });
            if (response.ok) {
                const userData = await response.json();
                setUser(userData.user);
            } else {
                setUser(null);
            }
        } catch (error) {
            console.error('Failed to refresh user:', error);
            setUser(null);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        // Set initial user
        setUser(initialUser);
    }, [initialUser]);

    const value = {
        user,
        setUser,
        refreshUser,
        isLoading,
    };

    return (
        <UserContext.Provider value={value}>
            {children}
        </UserContext.Provider>
    );
}
