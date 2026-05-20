import { Sidebar } from "./Sidebar";
import { Topbar } from "./Topbar";
import { Footer } from "./Footer";
import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";

export const AppShell = ({ children }: { children: React.ReactNode }) => {
    const location = useLocation();
    const [title, setTitle] = useState("SIGNALS");

    useEffect(() => {
        const path = location.pathname;
        if (path === '/' || path === '/leaderboard') setTitle("01. SELECTION");
        else if (path === '/signals') setTitle("02. MONITORING");
        else if (path === '/create-signal') setTitle("03. CONFIGURATION");
        else if (path === '/signal-detail') setTitle("04. VERIFICATION");
        else setTitle("TERMINAL");
    }, [location]);

    return (
        <div className="min-h-screen bg-terminal-black">
            <div className="bg-grid fixed inset-0 z-0 pointer-events-none"></div>
            <Sidebar />
            <Topbar title={title} />
            <main className="ml-64 pt-16 flex flex-col min-h-screen relative z-10">
                {children}
                <Footer />
            </main>
            
            {location.pathname !== '/create-signal' && (
                <Link 
                    to="/create-signal"
                    className="fixed bottom-20 right-8 w-14 h-14 bg-primary-fixed text-on-primary-fixed rounded-full flex items-center justify-center terminal-glow hover:scale-110 transition-transform duration-200 z-50 shadow-lg"
                >
                    <span className="material-symbols-outlined text-[32px]">add</span>
                </Link>
            )}
        </div>
    );
};
