import { useAppDispatch, useAppSelector } from '../../redux/store/Store';
import { logout } from '../../redux/slice/LoginSlice';

export default function Dashboard() {
    const { user } = useAppSelector((state) => state.auth);
    const dispatch = useAppDispatch();

    const handleLogout = () => {
        dispatch(logout());
    };

    return (
        <div className="p-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
                <h1 className="text-3xl font-bold mb-4">Dashboard</h1>
                <div className="mb-6">
                    <p className="text-lg">Welcome back, <span className="font-semibold">{user?.name}</span>!</p>
                    <p className="text-gray-600">Email: {user?.email}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <div className="bg-blue-50 p-4 rounded border border-blue-200">
                        <h3 className="font-bold text-blue-800">Total Orders</h3>
                        <p className="text-2xl text-blue-600">124</p>
                    </div>
                    <div className="bg-green-50 p-4 rounded border border-green-200">
                        <h3 className="font-bold text-green-800">Revenue</h3>
                        <p className="text-2xl text-green-600">$12,450</p>
                    </div>
                    <div className="bg-purple-50 p-4 rounded border border-purple-200">
                        <h3 className="font-bold text-purple-800">Customers</h3>
                        <p className="text-2xl text-purple-600">89</p>
                    </div>
                </div>

                <button
                    onClick={handleLogout}
                    className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
                >
                    Logout
                </button>
            </div>
        </div>
    );
}
