
import { useNavigate } from "react-router-dom";
const SplitScreen = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background h-screen overflow-hidden flex flex-col">
      
      <header className="h-16 flex justify-between items-center px-8 z-50 bg-surface/40 backdrop-blur-md">
        <div className="flex items-center gap-4">
          <span className="font-headline font-extrabold text-xl tracking-tighter text-on-surface">
            THE ARCHITECT
          </span>
        </div>

        <button
          onClick={() => navigate("/chat")}
          className="flex items-center gap-2 px-4 py-2 rounded-full bg-surface-container-high hover:bg-surface-variant transition-all text-sm"
        >
          <span className="material-symbols-outlined text-sm">close</span>
          <span>Close Document View</span>
        </button>
      </header>

      <main className="flex-1 flex w-full">
        
        <section className="flex-1 overflow-y-auto px-12 py-12 bg-surface-container-low">
          <div className="max-w-3xl mx-auto space-y-6">
            <h1 className="font-headline text-4xl font-extrabold text-on-surface">
              Neural Layer Integration
            </h1>

            <p className="text-on-surface-variant leading-relaxed">
              The primary architecture utilizes a multi-modal approach to contextual retrieval.
            </p>

            <div className="neon-highlight p-6 rounded-r-lg">
              <p className="text-on-surface italic">
                "The intersection of latent space navigation represents the next frontier."
              </p>
            </div>
          </div>
        </section>

        <section className="w-[480px] flex flex-col bg-surface border-l border-outline-variant/15">
          <div className="flex-1 p-6">
            <div className="bg-surface-container-low p-5 rounded-2xl text-on-surface-variant text-sm space-y-4">
              <p>
                Recursive feedback loops serve as a proactive anticipation engine.
              </p>
            </div>
          </div>

          <div className="p-6">
            <div className="relative flex items-center bg-surface-container-high rounded-full px-6 py-3">
              <input
                className="bg-transparent border-none focus:ring-0 text-sm w-full"
                placeholder="Query hub..."
              />
              <button className="w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center">
                <span className="material-symbols-outlined text-sm">
                  arrow_upward
                </span>
              </button>
            </div>
          </div>
        </section>

      </main>
    </div>
  );
};

export default SplitScreen;