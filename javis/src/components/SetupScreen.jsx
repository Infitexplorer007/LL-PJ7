import { useNavigate } from "react-router-dom";
import { useRef, useState } from "react";
import Sidebar from "./Sidebar";
import TopBar from "./TopBar";
import { uploadDocument, createSession } from "../api";

const SetupScreen = () => {
    const navigate = useNavigate();
    const fileInputRef = useRef(null);

    const [chatName, setChatName] = useState("");
    const [selectedFile, setSelectedFile] = useState(null);
    const [isDragging, setIsDragging] = useState(false);
    const [uploading, setUploading] = useState(false);
    const [error, setError] = useState("");

    const handleFileSelect = (file) => {
        if (file && file.type === "application/pdf") {
            setSelectedFile(file);
            setError("");
        } else {
            setError("Only PDF files are supported.");
        }
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setIsDragging(false);
        const file = e.dataTransfer.files[0];
        handleFileSelect(file);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!selectedFile) {
            setError("Please upload a PDF document.");
            return;
        }
        if (!chatName.trim()) {
            setError("Please give this chat a name.");
            return;
        }

        setUploading(true);
        setError("");

        try {
            const sessionId = createSession(); // generates + stores UUID in localStorage
            await uploadDocument(selectedFile, chatName, sessionId);
            navigate("/pipeline");
        } catch (err) {
            setError("Upload failed: " + err.message);
            setUploading(false);
        }
    };

    return (
        <div className="bg-background flex">
            <Sidebar />

            <div className="flex-1">
                <TopBar />

                <main className="pl-64 pt-16 min-h-screen relative flex items-center justify-center overflow-hidden">

                    <div className="container mx-auto px-12 py-12 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                        {/* Upload Drop Zone */}
                        <div className="order-2 lg:order-1">
                            <h2 className="text-3xl font-headline font-extrabold text-on-surface mb-4">
                                Knowledge Ingestion
                            </h2>

                            <div
                                className={`group relative aspect-video w-full rounded-xl border-2 border-dashed glass-panel flex flex-col items-center justify-center p-8 text-center transition-all cursor-pointer ${
                                    isDragging
                                        ? "border-primary/80 bg-primary/5"
                                        : selectedFile
                                        ? "border-primary/60 bg-primary/5"
                                        : "border-primary/20 hover:border-primary/60"
                                }`}
                                onClick={() => fileInputRef.current?.click()}
                                onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                                onDragLeave={() => setIsDragging(false)}
                                onDrop={handleDrop}
                            >
                                <input
                                    ref={fileInputRef}
                                    type="file"
                                    accept="application/pdf"
                                    className="hidden"
                                    onChange={(e) => handleFileSelect(e.target.files[0])}
                                />

                                {selectedFile ? (
                                    <>
                                        <span className="material-symbols-outlined text-4xl text-primary mb-4">
                                            picture_as_pdf
                                        </span>
                                        <p className="text-xl font-headline font-semibold text-on-surface">
                                            {selectedFile.name}
                                        </p>
                                        <p className="text-sm text-on-surface-variant mt-1">
                                            {(selectedFile.size / 1024 / 1024).toFixed(2)} MB · Click to change
                                        </p>
                                    </>
                                ) : (
                                    <>
                                        <span className="material-symbols-outlined text-4xl text-primary mb-4">
                                            upload_file
                                        </span>
                                        <p className="text-xl font-headline font-semibold text-on-surface">
                                            Drop your PDF here
                                        </p>
                                        <p className="text-sm text-on-surface-variant mt-2">
                                            or click to browse
                                        </p>
                                    </>
                                )}
                            </div>
                        </div>

                        {/* Setup Form */}
                        <div className="order-1 lg:order-2 flex justify-center">
                            <div className="w-full max-w-md glass-panel p-8 rounded-xl border border-outline-variant/10 shadow-2xl">

                                <h3 className="text-xl font-headline font-bold text-on-surface mb-8">
                                    Secure Chat Setup
                                </h3>

                                <form className="space-y-6" onSubmit={handleSubmit}>
                                    <div className="space-y-2">
                                        <label className="text-[11px] font-bold uppercase tracking-widest text-outline">
                                            Chat Name
                                        </label>
                                        <input
                                            type="text"
                                            placeholder="e.g., Strategic Q3 Planning"
                                            value={chatName}
                                            onChange={(e) => setChatName(e.target.value)}
                                            className="w-full bg-surface-container-high border-none rounded-lg py-4 px-4 text-on-surface outline-none"
                                        />
                                    </div>

                                    {error && (
                                        <p className="text-red-400 text-sm">{error}</p>
                                    )}

                                    <button
                                        type="submit"
                                        disabled={uploading}
                                        className="w-full py-4 rounded-xl bg-gradient-to-r from-primary to-primary-container text-on-primary font-extrabold uppercase tracking-widest active:scale-95 transition-all disabled:opacity-60 disabled:scale-100"
                                    >
                                        {uploading ? "Uploading..." : "Create Secure Chat"}
                                    </button>
                                </form>

                            </div>
                        </div>

                    </div>

                </main>
            </div>
        </div>
    );
};

export default SetupScreen;