import { useState, useEffect } from 'react';

export const useAuth = () => {
    const [token, setToken] = useState(null);

    const isExpired = () => {
        const expiration = localStorage.getItem('token_expires_at');
        if (!expiration) return true;
        const now = new Date().getTime();
        const expirationDate = new Date(expiration).getTime();
        return now > expirationDate;
    };

    useEffect(() => {
        const authenticate = async () => {
            try {
                const storedToken = localStorage.getItem('access_token');
                if (storedToken && !isExpired()) {
                    setToken(storedToken);
                    return;
                }

                const loginResponse = await fetch(
                    'https://safepaws.theportal.gr/api/auth/login',
                    {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify({
                            email: 'test@theportal.gr',
                            password: 'test12345678',
                        }),
                    },
                );

                const data = await loginResponse.json();
                setToken(data.data.access_token);
                const expirationDate = new Date(data.data.expires_at);
                localStorage.setItem('token_expires_at', expirationDate.toISOString());
                localStorage.setItem('access_token', data.data.access_token);
            } catch (error) {
                console.error('Authentication failed:', error);
                localStorage.removeItem('access_token');
                localStorage.removeItem('token_expires_at');
                setToken(null);
            }
        };
        authenticate();
    }, []);
    return { token };
};
