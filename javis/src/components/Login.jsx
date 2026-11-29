import { useNavigate } from "react-router-dom";
import { useState } from "react";

const LoginScreen = () => {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    // 🔐 Normal Login
    const handleLogin = (e) => {
        e.preventDefault();

        if (!email.trim()) return;

        // Extract name from email
        const name = email.split("@")[0];

        localStorage.setItem(
            "user",
            JSON.stringify({
                name: name,
                role: "Pro Architect",
            })
        );

        navigate("/onboarding");
    };

    // 🔥 Google Login (Mock for now)
    const handleGoogleLogin = () => {
        // Simulated Google user
        const googleUser = {
            name: "Google User",
            role: "Pro Architect",
        };

        localStorage.setItem("user", JSON.stringify(googleUser));

        navigate("/onboarding");
    };

    return (
        <div className="relative flex items-center justify-center min-h-screen p-6">

            {/* Background */}
            <div className="fixed inset-0 bg-radial-glow -z-10"></div>

            {/* Title */}
            <div className="fixed top-12 left-1/2 -translate-x-1/2 opacity-20 pointer-events-none">
                <span className="font-headline text-[10rem] font-extrabold tracking-tighter text-on-surface-variant/10">
                    ARCHITECT
                </span>
            </div>

            {/* Card */}
            <section className="w-full max-w-[440px] glass-card rounded-xl p-10 flex flex-col items-center">

                {/* Header */}
                <div className="text-center mb-10">
                    <div className="w-16 h-16 rounded-full primary-gradient flex items-center justify-center mb-6 mx-auto">
                        <span className="material-symbols-outlined text-on-primary text-3xl">
                            psychology
                        </span>
                    </div>

                    <h1 className="text-3xl font-bold text-on-surface">
                        The Architect
                    </h1>

                    <p className="text-on-surface-variant text-sm">
                        Your AI-powered second brain
                    </p>
                </div>

                {/* Form */}
                <form className="w-full space-y-5" onSubmit={handleLogin}>
                    
                    <div>
                        <label className="text-xs text-on-surface-variant">
                            Email
                        </label>
                        <input
                            type="email"
                            placeholder="email@nexus.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full bg-surface-container-high rounded-md px-4 py-3 text-on-surface outline-none"
                        />
                    </div>

                    <div>
                        <label className="text-xs text-on-surface-variant">
                            Password
                        </label>
                        <input
                            type="password"
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full bg-surface-container-high rounded-md px-4 py-3 text-on-surface outline-none"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-gradient-to-r from-primary to-primary-container text-on-primary py-3 rounded-full font-bold"
                    >
                        Log In
                    </button>
                </form>

                {/* Divider */}
                <div className="flex items-center w-full my-6">
                    <div className="flex-grow h-[1px] bg-outline-variant/20"></div>
                    <span className="px-4 text-xs text-outline">OR</span>
                    <div className="flex-grow h-[1px] bg-outline-variant/20"></div>
                </div>

                {/* Google Button */}
                <button
                    onClick={handleGoogleLogin}
                    className="w-14 h-14 rounded-full bg-surface-container-high flex items-center justify-center hover:scale-110 transition"
                >
                    <svg className="w-6 h-6" viewBox="0 0 24 24">
                        <path fill="#4285F4" d="M22.56 12.25H12v4.26h5.92..." />
                    </svg>
                </button>

            </section>
        </div>
    );
};

export default LoginScreen;