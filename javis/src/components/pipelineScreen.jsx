import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import Sidebar from "./Sidebar";
import TopBar from "./TopBar";
import { getPipelineStatus, getSessionId } from "../api";

const STAGES = [
    { key: "chunking",  label: "Semantic Chunking",  icon: "content_cut",  desc: "Splitting document into meaningful chunks" },
    { key: "embedding", label: "Vector Embedding",   icon: "sync",         desc: "Generating embeddings with MiniLM-L6" },
    { key: "indexing",  label: "Knowledge Indexing", icon: "database",     desc: "Storing vectors in ChromaDB" },
];

const STATUS_ORDER = ["processing", "chunking", "embedding", "indexing", "ready"];

function stageState(stageKey, currentStatus) {
    const stageIdx = STATUS_ORDER.indexOf(stageKey);
    const currentIdx = STATUS_ORDER.indexOf(currentStatus);
    if (currentIdx > stageIdx) return "done";
    if (currentIdx === stageIdx) return "active";
    return "pending";
}

const PipelineScreen = () => {
    const navigate = useNavigate();
    const [status, setStatus] = useState("processing");
    const [filename, setFilename] = useState("");
    const [error, setError] = useState("");
    const sessionId = getSessionId();

    useEffect(() => {
        if (status === "ready" || status === "error" || status === "not_found") return;

        const interval = setInterval(async () => {
            try {
                const data = await getPipelineStatus(sessionId);
                setStatus(data.status);
                setFilename(data.filename || "");
                if (data.error) setError(data.error);

                if (data.status === "ready") {
                    clearInterval(interval);
                    setTimeout(() => navigate("/chat"), 1200);
                }
                if (data.status === "error") {
                    clearInterval(interval);
                }
            } catch (e) {
                setError("Could not reach backend. Is Django running?");
                clearInterval(interval);
            }
        }, 2000);

        return () => clearInterval(interval);
    }, [sessionId, status, navigate]);

    return (
        <div className="bg-background flex">
            <Sidebar />

            <div className="flex-1">
                <TopBar />

                <main className="ml-64 pt-24 px-12 pb-12 min-h-screen">

                    {/* Header */}
                    <div className="mb-12 flex justify-between items-end">
                        <div>
                            <h1 className="font-headline text-4xl font-extrabold text-on-surface tracking-tight mb-2">
                                Active Neural Pipeline
                            </h1>

                            <p className="text-on-surface-variant font-light flex items-center gap-2">
                                <span className={`w-2 h-2 rounded-full ${status === "ready" ? "bg-green-400" : status === "error" ? "bg-red-400" : "bg-primary animate-pulse shadow-[0_0_8px_#ddb7ff]"}`}></span>
                                {filename ? `Processing: ${filename}` : "Initialising pipeline..."}
                            </p>
                        </div>
                    </div>

                    {/* Pipeline Stage Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                        {STAGES.map((stage) => {
                            const state = stageState(stage.key, status);
                            return (
                                <div
                                    key={stage.key}
                                    className={`glass-card p-8 rounded-xl transition-all duration-500 ${
                                        state === "active"
                                            ? "bg-surface-container-high/60 border border-primary/30 shadow-[0_0_50px_rgba(120,24,198,0.15)] ring-1 ring-primary/20"
                                            : state === "done"
                                            ? "bg-surface-container-low/40"
                                            : "bg-surface-container-low/40 opacity-50"
                                    }`}
                                >
                                    <span className={`material-symbols-outlined mb-6 ${
                                        state === "active" ? "text-primary animate-spin" :
                                        state === "done"   ? "text-green-400" :
                                        "text-neutral-400"
                                    }`}>
                                        {state === "done" ? "check_circle" : stage.icon}
                                    </span>

                                    <h3 className="text-xl font-headline font-bold mb-2">
                                        {stage.label}
                                    </h3>

                                    <p className="text-sm text-on-surface-variant mb-4">
                                        {stage.desc}
                                    </p>

                                    <p className={`text-xs font-bold uppercase tracking-widest ${
                                        state === "active" ? "text-primary" :
                                        state === "done"   ? "text-green-400" :
                                        "text-neutral-500"
                                    }`}>
                                        {state === "active" ? "● PROCESSING" :
                                         state === "done"   ? "✓ COMPLETED"  :
                                         "○ PENDING"}
                                    </p>

                                    {/* Progress bar for active stage */}
                                    {state === "active" && (
                                        <div className="mt-4 h-1.5 w-full bg-surface-container rounded-full overflow-hidden">
                                            <div className="h-full bg-gradient-to-r from-primary to-primary-container rounded-full animate-pulse" style={{ width: "75%" }} />
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>

                    {/* Error */}
                    {error && (
                        <p className="text-red-400 mb-8">⚠️ {error}</p>
                    )}

                    {/* Ready state */}
                    {status === "ready" && (
                        <div className="text-center space-y-4">
                            <p className="text-green-400 font-bold text-lg">✓ Document indexed successfully! Redirecting to chat...</p>
                        </div>
                    )}

                    {/* Manual override */}
                    {status !== "ready" && (
                        <button
                            onClick={() => navigate("/chat")}
                            className="py-4 px-8 bg-primary text-on-primary rounded-full font-bold opacity-40 hover:opacity-100 transition"
                        >
                            Go to Chat (skip)
                        </button>
                    )}

                </main>
            </div>
        </div>
    );
};

export default PipelineScreen;