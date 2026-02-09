export default function Home() {
    return (
        <div className="p-8">
            <h1 className="text-4xl font-bold mb-6">Welcome to My App</h1>
            <p className="text-lg text-gray-700 mb-8">
                This is the public home page accessible to everyone.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow">
                    <h2 className="text-2xl font-bold mb-4">Features</h2>
                    <ul className="list-disc pl-5 space-y-2">
                        <li>Secure Authentication</li>
                        <li>Protected Routes</li>
                        <li>Dashboard Analytics</li>
                        <li>User Management</li>
                    </ul>
                </div>
                <div className="p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow">
                    <h2 className="text-2xl font-bold mb-4">Getting Started</h2>
                    <p>
                        Please login to access your dashboard and manage your account settings.
                    </p>
                </div>
            </div>
        </div>
    );
}
