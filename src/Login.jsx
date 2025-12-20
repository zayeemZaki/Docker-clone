import { useState } from 'react';
import { supabase } from './supabaseClient';

export default function Login() {

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    async function handleSubmit(e) {
        e.preventDefault();
        const { data, error } = await supabase.auth.signInWithPassword({
            email: email,
            password: password,
        })

        if (error) {
            console.error("Login Error:", error);
            alert("Login failed! Check console for details.");
        } else {
            console.log("Login Successful:", data);
            alert("Login successful!");
        }
    }

    return (
        <form onSubmit={handleSubmit}>
            <h2>Login Page</h2>
            <input 
                type="email" 
                placeholder="Email" 
                value={email} 
                onChange={(e) => setEmail(e.target.value)} 
            />
            <input 
                type="password" 
                placeholder="Password" 
                value={password} 
                onChange={(e) => setPassword(e.target.value)} 
            />
            <button type="submit">Login</button>
        </form>
    )
}