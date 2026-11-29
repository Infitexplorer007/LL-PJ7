import Sidebar from "./Sidebar";
import TopBar from "./TopBar";

const MemoryScreen = () => {
    return (
        <div className="bg-background flex">
            <Sidebar />

            <div className="flex-1">
                <TopBar />

                <main className="ml-64 pt-24 pb-12 px-10 min-h-screen">
                    
                    {/* Memory Hub */}
                    <section className="mb-12 relative overflow-hidden rounded-xl bg-surface-container-low p-8 border border-outline-variant/5">
                        
                        <div className="absolute inset-0 knowledge-map-gradient"></div>

                        <div className="relative z-10">
                            <h2 className="text-3xl font-headline font-extrabold tracking-tight text-on-surface mb-2">
                                Memory Hub
                            </h2>
                            <p className="text-on-surface-variant max-w-md leading-relaxed text-sm">
                                Visual representation of synthesized thoughts.
                            </p>
                        </div>

                        {/* Visual Nodes */}
                        <div className="relative h-48 mt-8 flex items-center justify-center">
                            
                            <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center border border-primary/40">
                                <span className="material-symbols-outlined text-primary">
                                    hub
                                </span>
                            </div>

                            <div className="absolute top-4 left-1/4 w-3 h-3 rounded-full bg-secondary"></div>
                            <div className="absolute top-10 right-1/4 w-4 h-4 rounded-full bg-primary-container"></div>
                        </div>

                    </section>

                    {/* Memory Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {[1, 2, 3].map((i) => (
                            <div
                                key={i}
                                className="group bg-surface-container-high rounded-lg p-6 hover:bg-surface-container-highest transition-all"
                            >
                                <span className="material-symbols-outlined text-primary mb-4">
                                    auto_awesome
                                </span>

                                <h3 className="text-lg font-headline font-bold mb-3">
                                    Synthesized Thought {i}
                                </h3>

                                <p className="text-sm text-on-surface-variant">
                                    The shift is from chronological feeds to spatial networks of information.
                                </p>
                            </div>
                        ))}
                    </div>

                </main>
            </div>
        </div>
    );
};

export default MemoryScreen;