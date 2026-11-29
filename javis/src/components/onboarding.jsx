import { useNavigate } from "react-router-dom";

const OnboardingScreen = () => {
    const navigate = useNavigate();

    return (
        <main className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6 lg:px-12 py-16">
            
            {/* Background Effects */}
            <div className="fixed inset-0 z-0 pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary-container/10 blur-[120px] rounded-full"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-tertiary-container/5 blur-[120px] rounded-full"></div>
                <div className="absolute inset-0 intelligence-glow"></div>
            </div>

            {/* Header */}
            <header className="text-center mb-16 max-w-2xl">
                <div className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full bg-surface-container-low text-primary text-xs font-semibold tracking-widest uppercase">
                    <span className="material-symbols-outlined text-[14px]">
                        psychology
                    </span>
                    Step 02 / Intent
                </div>

                <h1 className="font-headline text-4xl md:text-5xl font-extrabold tracking-tight text-on-surface mb-6 leading-tight">
                    What do you want to use your Second Brain for?
                </h1>
            </header>

            {/* Options Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-5xl mb-16">
                {["Studying", "Work / Research", "Personal Knowledge", "Custom"].map((title, i) => (
                    <button
                        key={i}
                        className="group relative flex flex-col items-start p-8 glass-card border-none rounded-xl text-left transition-all duration-500 hover:scale-[1.02] hover:bg-surface-container-high active:scale-95"
                    >
                        <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-6 text-primary group-hover:bg-primary group-hover:text-on-primary transition-all duration-300">
                            <span className="material-symbols-outlined text-3xl">
                                {["auto_stories", "work", "self_improvement", "bolt"][i]}
                            </span>
                        </div>

                        <h3 className="font-headline text-2xl font-bold mb-2">
                            {title}
                        </h3>

                        <p className="text-on-surface-variant text-sm font-light">
                            Customizable intelligence workflow for your specific cognitive needs.
                        </p>
                    </button>
                ))}
            </div>

            {/* Footer */}
            <footer className="flex flex-col items-center gap-6 w-full max-w-sm">
                <button
                    onClick={() => navigate("/dashboard")}
                    className="w-full h-14 bg-gradient-to-r from-primary to-primary-container text-on-primary-fixed font-headline font-bold rounded-full text-lg shadow-[0_0_30px_rgba(221,183,255,0.2)] hover:shadow-[0_0_50px_rgba(221,183,255,0.4)] transition-all duration-300 active:scale-95"
                >
                    Continue to Workspace
                </button>
            </footer>
        </main>
    );
};

export default OnboardingScreen;