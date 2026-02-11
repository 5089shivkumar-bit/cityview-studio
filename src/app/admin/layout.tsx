import Sidebar from './components/Sidebar';

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex min-h-screen bg-gray-50 font-sans">
            {/* Sidebar Sidebar */}
            <div className="w-64 flex-shrink-0">
                <Sidebar />
            </div>

            {/* Content Container */}
            <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
                {children}
            </div>
        </div>
    );
}
