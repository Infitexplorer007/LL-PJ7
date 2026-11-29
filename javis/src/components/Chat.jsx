import { useNavigate } from "react-router-dom";
import { useState, useRef, useEffect } from "react";
import Sidebar from "./Sidebar";
import TopBar from "./TopBar";
import { sendMessage, getChatHistory, getSessionId } from "../api";

const ChatScreen = () => {
    const navigate = useNavigate();

    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);
    const [sessionId] = useState(() => getSessionId());

    const bottomRef = useRef(null);

    // Load chat history on mount
    useEffect(() => {
        getChatHistory(sessionId)
            .then((history) => {
                if (history.length > 0) setMessages(history);
            })
            .catch(() => {}); // ignore if no history yet
    }, [sessionId]);

    // Auto-scroll on new message
    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    const handleSend = async () => {
        if (!input.trim() || loading) return;

        const userMessage = { role: "user", content: input };
        setMessages((prev) => [...prev, userMessage]);
        setInput("");
        setLoading(true);

        try {
            const data = await sendMessage(input, sessionId);
            const aiMessage = { role: "ai", content: data.answer };
            setMessages((prev) => [...prev, aiMessage]);
        } catch (err) {
            const errMessage = {
                role: "ai",
                content: "⚠️ Something went wrong. Make sure the backend is running.",
            };
            setMessages((prev) => [...prev, errMessage]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-background flex">
            <Sidebar />

            <div className="flex-1">
                <TopBar title="Project Architect Alpha" />

                <main className="pl-64 pt-16 h-screen flex flex-col">

                    {/* Chat Area */}
                    <div className="flex-1 overflow-y-auto px-8 py-10 space-y-8">

                        {/* Empty State */}
                        {messages.length === 0 && !loading && (
                            <div className="flex flex-col items-center justify-center h-full text-center">
                                <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center animate-spin">
                                    <span className="material-symbols-outlined text-primary text-3xl">
                                        hub
                                    </span>
                                </div>
                                <p className="mt-6 text-on-surface-variant">
                                    Your neural core is ready...
                                </p>
                                <p className="mt-2 text-on-surface-variant/50 text-sm">
                                    Upload a document from Setup, or ask anything.
                                </p>
                            </div>
                        )}

                        {/* Messages */}
                        {messages.map((msg, i) => (
                            <div
                                key={i}
                                className={`flex ${
                                    msg.role === "user"
                                        ? "justify-end"
                                        : "justify-start"
                                }`}
                            >
                                {/* AI Message */}
                                {msg.role === "ai" && (
                                    <div className="flex gap-3 max-w-3xl">
                                        <div className="w-8 h-8 rounded-full bg-surface-container-high flex items-center justify-center text-primary shrink-0">
                                            🤖
                                        </div>
                                        <div className="bg-surface-container-low/80 backdrop-blur-md border border-outline-variant/20 p-5 rounded-2xl text-on-surface shadow-md whitespace-pre-wrap">
                                            {msg.content}
                                        </div>
                                    </div>
                                )}

                                {/* User Message */}
                                {msg.role === "user" && (
                                    <div className="max-w-xl bg-gradient-to-r from-primary to-primary-container text-on-primary px-6 py-4 rounded-2xl shadow-lg">
                                        {msg.content}
                                    </div>
                                )}
                            </div>
                        ))}

                        {/* Loading indicator */}
                        {loading && (
                            <div className="flex justify-start">
                                <div className="flex gap-3 max-w-3xl">
                                    <div className="w-8 h-8 rounded-full bg-surface-container-high flex items-center justify-center text-primary shrink-0">
                                        🤖
                                    </div>
                                    <div className="bg-surface-container-low/80 backdrop-blur-md border border-outline-variant/20 p-5 rounded-2xl text-on-surface shadow-md">
                                        <div className="flex gap-1 items-center">
                                            <span className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: '0ms' }} />
                                            <span className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: '150ms' }} />
                                            <span className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: '300ms' }} />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        <div ref={bottomRef}></div>
                    </div>

                    {/* Input Box */}
                    <div className="p-6">
                        <div className="max-w-4xl mx-auto bg-surface-container-low/80 backdrop-blur-md rounded-2xl border border-outline-variant/10 p-3 flex items-center gap-3">

                            <span className="material-symbols-outlined text-on-surface-variant">
                                attach_file
                            </span>

                            <textarea
                                rows="1"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyDown={(e) => {
                                    if (e.key === "Enter" && !e.shiftKey) {
                                        e.preventDefault();
                                        handleSend();
                                    }
                                }}
                                placeholder="Architect a new thought..."
                                className="flex-1 bg-transparent outline-none text-on-surface resize-none"
                                disabled={loading}
                            />

                            <button
                                onClick={handleSend}
                                disabled={loading}
                                className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center text-on-primary hover:scale-110 active:scale-95 transition shadow-lg disabled:opacity-50 disabled:scale-100"
                            >
                                <span className="material-symbols-outlined">
                                    send
                                </span>
                            </button>

                        </div>
                    </div>

                </main>
            </div>
        </div>
    );
};

export default ChatScreen;
