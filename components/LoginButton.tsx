'use client'

import { createClient } from '@supabase/supabase-js'
import { Button } from "@/components/ui/button"
import { useState, useEffect } from 'react'

const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

export default function LoginButton() {
    const [user, setUser] = useState<any>(null);

    useEffect(() => {
        const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
            setUser(session?.user ?? null);
        });
        return () => subscription.unsubscribe();
    }, []);

    const handleLogin = async () => {
        await supabase.auth.signInWithOAuth({
            provider: 'google',
            options: {
                redirectTo: `${window.location.origin}/`,
            },
        });
    };

    const handleLogout = async () => {
        await supabase.auth.signOut();
    };

    if (user) {
        return (
            <div className="flex items-center gap-2">
                <span className="text-sm font-medium hidden md:inline-block">Welcome, {user.user_metadata.full_name?.split(' ')[0]}</span>
                <Button variant="outline" size="sm" onClick={handleLogout}>
                    Sign Out
                </Button>
            </div>
        )
    }

    return (
        <Button variant="outline" size="sm" onClick={handleLogin}>
            Sign In
        </Button>
    )
}
