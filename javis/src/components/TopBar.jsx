const TopBar = ({ title = "" }) => {
    return (
        <header className="fixed top-0 right-0 left-64 h-16 flex justify-between items-center px-8 z-30 bg-transparent backdrop-blur-md">
            
            {/* Left Section */}
            <div className="flex items-center gap-4 flex-1">
                {title ? (
                    <div className="flex items-center gap-2 bg-surface-container-low px-4 py-2 rounded-full">
                        <span className="material-symbols-outlined text-indigo-400 text-lg">
                            chat_bubble
                        </span>
                        <span className="font-headline font-bold text-on-surface">
                            {title}
                        </span>
                        <span className="material-symbols-outlined text-on-surface-variant text-sm">
                            lock
                        </span>
                    </div>
                ) : (
                    <div className="flex items-center gap-3 bg-surface-container-low px-4 py-2 rounded-full w-full max-w-md border border-outline-variant/10">
                        <span className="material-symbols-outlined text-neutral-400 text-sm">
                            search
                        </span>
                        <input
                            type="text"
                            placeholder="Search neural nodes..."
                            className="bg-transparent border-none outline-none text-sm text-on-surface w-full placeholder:text-neutral-500"
                        />
                    </div>
                )}
            </div>

            {/* Right Section */}
            <div className="flex items-center gap-6">
                <button className="text-neutral-400 hover:text-neutral-100 transition-colors">
                    <span className="material-symbols-outlined">
                        notifications
                    </span>
                </button>

                <button className="text-neutral-400 hover:text-neutral-100 transition-colors">
                    <span className="material-symbols-outlined">
                        settings
                    </span>
                </button>

                <div className="h-4 w-[1px] bg-outline-variant/30"></div>

                <span className="font-headline font-bold text-indigo-400 tracking-wider">
                    THE ARCHITECT
                </span>
            </div>
        </header>
    );
};

export default TopBar;