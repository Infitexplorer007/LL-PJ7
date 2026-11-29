import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import Sidebar from "./Sidebar";
import TopBar from "./TopBar";
import { getDocuments } from "../api";

const statusColor = {
    ready:      "text-green-400",
    processing: "text-yellow-400",
    chunking:   "text-blue-400",
    embedding:  "text-blue-400",
    indexing:   "text-blue-400",
    error:      "text-red-400",
};

const ArchivesScreen = () => {
    const navigate = useNavigate();
    const [documents, setDocuments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        getDocuments()
            .then((data) => {
                setDocuments(data);
                setLoading(false);
            })
            .catch(() => {
                setError("Could not load documents. Is the backend running?");
                setLoading(false);
            });
    }, []);

    const formatDate = (iso) => {
        const d = new Date(iso);
        return d.toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" });
    };

    return (
        <div className="bg-background flex">
            <Sidebar />

            <div className="flex-1">
                <TopBar />

                <main className="pl-64 pt-16 h-screen flex flex-col p-8">

                    {/* Header */}
                    <div className="flex items-end justify-between mb-8 border-b border-outline-variant/10 pb-4">
                        <div className="flex gap-12">
                            <h1 className="text-2xl font-headline font-extrabold text-on-surface border-b-2 border-primary">
                                Documents
                            </h1>
                            <h1 className="text-2xl font-headline font-medium text-outline-variant">
                                Memory
                            </h1>
                        </div>
                        <button
                            onClick={() => navigate("/setup")}
                            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-on-primary text-sm font-bold hover:scale-105 transition"
                        >
                            <span className="material-symbols-outlined text-sm">add</span>
                            New Document
                        </button>
                    </div>

                    {/* Content */}
                    <div className="flex-1 overflow-y-auto space-y-4 pr-4">

                        {loading && (
                            <div className="flex items-center justify-center h-32 text-on-surface-variant">
                                <span className="material-symbols-outlined animate-spin mr-2">sync</span>
                                Loading documents...
                            </div>
                        )}

                        {error && (
                            <p className="text-red-400 text-sm">{error}</p>
                        )}

                        {!loading && !error && documents.length === 0 && (
                            <div className="flex flex-col items-center justify-center h-48 text-on-surface-variant gap-4">
                                <span className="material-symbols-outlined text-5xl opacity-30">folder_open</span>
                                <p>No documents yet. Upload one from Setup.</p>
                                <button
                                    onClick={() => navigate("/setup")}
                                    className="px-6 py-2 rounded-full bg-primary text-on-primary font-bold text-sm hover:scale-105 transition"
                                >
                                    Upload Document
                                </button>
                            </div>
                        )}

                        {documents.map((doc) => (
                            <div
                                key={doc.id}
                                className="glass-card flex items-center justify-between p-5 rounded-2xl border border-outline-variant/5"
                            >
                                <div className="flex items-center gap-5">
                                    <div className="w-12 h-12 rounded-xl bg-tertiary-container/30 flex items-center justify-center text-tertiary shrink-0">
                                        <span className="material-symbols-outlined">picture_as_pdf</span>
                                    </div>

                                    <div>
                                        <h3 className="font-headline font-bold text-on-surface">
                                            {doc.chat_name}
                                        </h3>
                                        <p className="text-xs text-on-surface-variant">
                                            {doc.filename} · {formatDate(doc.created_at)}
                                        </p>
                                        <p className={`text-xs font-bold uppercase mt-0.5 ${statusColor[doc.status] || "text-on-surface-variant"}`}>
                                            {doc.status}
                                        </p>
                                    </div>
                                </div>

                                <button
                                    disabled={doc.status !== "ready"}
                                    onClick={() => {
                                        localStorage.setItem("currentSessionId", doc.session_id);
                                        navigate("/chat");
                                    }}
                                    className="bg-surface-container-highest px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-primary hover:text-on-primary transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                                >
                                    {doc.status === "ready" ? "Open in Chat" : "Processing..."}
                                </button>
                            </div>
                        ))}
                    </div>
                </main>
            </div>
        </div>
    );
};

export default ArchivesScreen;