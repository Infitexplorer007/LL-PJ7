const ArchivesScreen = () => {
            return (
                <div class="bg-background">
                    <Sidebar />
                    <TopBar />
                    <main class="pl-64 pt-16 h-screen flex flex-col p-8">
                        <div class="flex items-end justify-between mb-8 border-b border-outline-variant/10 pb-4">
                            <div class="flex gap-12">
                                <h1 class="text-2xl font-headline font-extrabold text-on-surface border-b-2 border-primary">Documents</h1>
                                <h1 class="text-2xl font-headline font-medium text-outline-variant">Memory</h1>
                            </div>
                        </div>
                        <div class="flex-1 overflow-y-auto space-y-4 pr-4">
                            {['Q3_Financial_Strategy_2024.pdf', 'Architectural_Guidelines_v2.docx', 'Neural_Weights_Synthesis.csv'].map((doc, i) => (
                                <div key={i} class="glass-card flex items-center justify-between p-5 rounded-2xl border border-outline-variant/5">
                                    <div class="flex items-center gap-5">
                                        <div class="w-12 h-12 rounded-xl bg-tertiary-container/30 flex items-center justify-center text-tertiary">
                                            <span class="material-symbols-outlined">picture_as_pdf</span>
                                        </div>
                                        <div>
                                            <h3 class="font-headline font-bold text-on-surface">{doc}</h3>
                                            <p class="text-xs text-on-surface-variant">Uploaded 2h ago</p>
                                        </div>
                                    </div>
                                    <button class="bg-surface-container-highest px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-primary hover:text-on-primary transition-all">Open in Chat</button>
                                </div>
                            ))}
                        </div>
                    </main>
                </div>
            );
        };
