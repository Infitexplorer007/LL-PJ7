const PipelineScreen = () => {
            const navigate = useNavigate();
            return (
                <div class="bg-background">
                    <Sidebar />
                    <TopBar />
                    <main class="ml-64 pt-24 px-12 pb-12 min-h-screen">
                        <div class="mb-12 flex justify-between items-end">
                            <div>
                                <h1 class="font-headline text-4xl font-extrabold text-on-surface tracking-tight mb-2">Active Neural Pipeline</h1>
                                <p class="text-on-surface-variant font-light flex items-center gap-2">
                                    <span class="w-2 h-2 rounded-full bg-primary animate-pulse shadow-[0_0_8px_#ddb7ff]"></span> Processing large-scale clusters
                                </p>
                            </div>
                        </div>
                        <div class="grid grid-cols-3 gap-8 mb-16">
                            <div class="glass-card bg-surface-container-low/40 p-8 rounded-xl">
                                <span class="material-symbols-outlined text-secondary mb-6">content_cut</span>
                                <h3 class="text-xl font-headline font-bold mb-2">Semantic Chunking</h3>
                                <p class="text-sm text-on-surface-variant">STATUS: COMPLETED</p>
                            </div>
                            <div class="glass-card bg-surface-container-high/60 border border-primary/30 p-8 rounded-xl shadow-[0_0_50px_rgba(120,24,198,0.15)] ring-1 ring-primary/20">
                                <span class="material-symbols-outlined text-primary animate-spin mb-6">sync</span>
                                <h3 class="text-xl font-headline font-bold mb-2">Vector Embedding</h3>
                                <div class="h-1.5 w-full bg-surface-container rounded-full overflow-hidden">
                                    <div class="h-full bg-gradient-to-r from-primary to-primary-container rounded-full" style={{ width: '75%' }}></div>
                                </div>
                            </div>
                            <div class="glass-card bg-surface-container-low/40 p-8 rounded-xl opacity-60">
                                <span class="material-symbols-outlined text-neutral-400 mb-6">database</span>
                                <h3 class="text-xl font-headline font-bold mb-2">Knowledge Indexing</h3>
                                <p class="text-sm text-on-surface-variant">STATUS: PENDING</p>
                            </div>
                        </div>
                        <button onClick={() => navigate('/chat')} class="py-4 px-8 bg-primary text-on-primary rounded-full font-bold">Preview Result</button>
                    </main>
                </div>
            );
        };
