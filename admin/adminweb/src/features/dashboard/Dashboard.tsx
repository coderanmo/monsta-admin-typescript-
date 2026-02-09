import { useEffect } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend, } from "recharts";
import { Card, CardContent } from "@/components/ui/card";
import { User, Briefcase, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";

const barData = [
  { name: "Jan", users: 400 },
  { name: "Feb", users: 700 },
  { name: "Mar", users: 500 },
  { name: "Apr", users: 900 },
  { name: "May", users: 1200 },
];

const pieData = [
  { name: "Frontend", value: 40 },
  { name: "Backend", value: 30 },
  { name: "Database", value: 20 },
  { name: "DevOps", value: 10 },
];

export default function Dashboard() {

  useEffect(() => {
    // Example: Fetch user data from API
    // axios.get('/api/me').then(res => setUser(res.data))
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row justify-between items-center mb-6"
      >
      </motion.div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard title="Users" value="1,245" icon={<User />} />
        <StatCard title="Jobs" value="356" icon={<Briefcase />} />
        <StatCard title="Revenue" value="₹78K" icon={<TrendingUp />} />
        <StatCard title="Growth" value="18%" icon={<TrendingUp />} />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Bar Chart */}
        <Card className="rounded-2xl shadow-lg">
          <CardContent className="p-4">
            <h2 className="text-lg font-semibold mb-4">Monthly Users</h2>

            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={barData}>
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="users" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Pie Chart */}
        <Card className="rounded-2xl shadow-lg">
          <CardContent className="p-4">
            <h2 className="text-lg font-semibold mb-4">Skills Distribution</h2>

            <div className="h-72 w-full flex justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={90}
                    label
                  >
                    {pieData.map((_, index) => (
                      <Cell key={index} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

/* Reusable Stat Card */
interface StatCardProps {
  title: string;
  value: string;
  icon: React.ReactNode;
}

function StatCard({ title, value, icon }: StatCardProps) {
  return (
    <motion.div whileHover={{ scale: 1.03 }}>
      <Card className="rounded-2xl shadow-md">
        <CardContent className="p-4 flex items-center gap-4">
          <div className="p-3 bg-blue-100 rounded-xl text-blue-600">
            {icon}
          </div>

          <div>
            <p className="text-sm text-gray-500">{title}</p>
            <h3 className="text-xl font-bold">{value}</h3>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
