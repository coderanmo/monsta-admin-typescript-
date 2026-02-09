import SideBar from './SideBar';

interface LayoutProps {
    children?: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
    return (
        <div className="flex w-full h-screen overflow-hidden">
            <aside className="w-[22%] min-w-[250px] flex-shrink-0">
                <SideBar />
            </aside>
            <main className="w-[78%] flex-1 overflow-y-auto bg-gray-100 p-8">
                {children}
            </main>
        </div>
    );
}