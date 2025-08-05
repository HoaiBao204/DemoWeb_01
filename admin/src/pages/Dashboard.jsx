import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { backendUrl, currency } from '../App';
import { toast } from 'react-toastify';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid,
    Tooltip, ResponsiveContainer, LineChart, Line
} from 'recharts';
import {
    PieChart, Pie, Cell, Legend
} from 'recharts';
import * as XLSX from 'xlsx';

const Dashboard = ({ token }) => {
    const [summary, setSummary] = useState({ totalRevenue: 0, totalOrders: 0, totalUsers: 0 });
    const [filterMode, setFilterMode] = useState('year');
    const currentYear = new Date().getFullYear();
    const currentMonth = new Date().getMonth() + 1;
    const [year, setYear] = useState(currentYear);
    const [month, setMonth] = useState(currentMonth);
    const [revenueData, setRevenueData] = useState([]);
    const [orderStatusData, setOrderStatusData] = useState([]);
    const [dailyRevenueData, setDailyRevenueData] = useState([]);
    const [topProducts, setTopProducts] = useState([]);

    useEffect(() => {
        fetchSummary();
        fetchRevenue();
        fetchOrderStatus();
        fetchDailyRevenue();
        fetchTopProducts();
    }, [filterMode, year, month]);

    const fetchSummary = async () => {
        try {
            const res = await axios.get(`${backendUrl}/api/admin/summary`, { headers: { token } });
            if (res.data.success) setSummary(res.data);
            else toast.error(res.data.message);
        } catch {
            toast.error("Failed to load summary");
        }
    };

    const fetchRevenue = async () => {
        try {
            const url = filterMode === 'year'
                ? `${backendUrl}/api/admin/revenue?year=${year}`
                : `${backendUrl}/api/admin/revenue?year=${year}&month=${month}`;
            const res = await axios.get(url, { headers: { token } });
            if (res.data.success) {
                const data = Array.isArray(res.data.revenue)
                    ? res.data.revenue
                    : [{ month: res.data.revenue.month, revenue: res.data.revenue.revenue }];
                setRevenueData(data);
            } else toast.error(res.data.message);
        } catch {
            toast.error("Failed to load revenue data");
        }
    };

    const fetchOrderStatus = async () => {
        try {
            const res = await axios.get(`${backendUrl}/api/admin/order-status`, { headers: { token } });
            if (res.data.success) setOrderStatusData(res.data.data);
            else toast.error(res.data.message);
        } catch {
            toast.error("Failed to load order status");
        }
    };

    const fetchDailyRevenue = async () => {
        try {
            if (filterMode === 'month') {
                const res = await axios.get(`${backendUrl}/api/admin/daily-revenue?year=${year}&month=${month}`, { headers: { token } });
                if (res.data.success) setDailyRevenueData(res.data.data);
                else toast.error(res.data.message);
            }
        } catch {
            toast.error("Failed to load daily revenue");
        }
    };

    const fetchTopProducts = async () => {
        try {
            const res = await axios.get(`${backendUrl}/api/admin/top-products`, { headers: { token } });
            if (res.data.success) setTopProducts(res.data.products);
            else toast.error(res.data.message);
        } catch {
            toast.error("Failed to load top products");
        }
    };

    const exportToExcel = () => {
        const ws = XLSX.utils.json_to_sheet(revenueData);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, "RevenueData");
        XLSX.writeFile(wb, `revenue_${filterMode}_${filterMode === 'year' ? year : `${month}-${year}`}.xlsx`);
    };

    return (
        <div className="flex flex-col gap-8">
            {/* Tổng quan */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div className="bg-white p-6 rounded-lg shadow-md text-center">
                    <h2 className="text-lg font-semibold mb-2">Total Revenue</h2>
                    <p className="text-2xl font-bold text-green-600">{currency}{summary.totalRevenue}</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-md text-center">
                    <h2 className="text-lg font-semibold mb-2">Total Orders</h2>
                    <p className="text-2xl font-bold text-blue-600">{summary.totalOrders}</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-md text-center">
                    <h2 className="text-lg font-semibold mb-2">Total Users</h2>
                    <p className="text-2xl font-bold text-purple-600">{summary.totalUsers}</p>
                </div>
            </div>

            {/* Bộ lọc thời gian + Export */}
            <div className="bg-white p-6 rounded-lg shadow-md">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-4">
                    <div className="flex gap-4 flex-wrap">
                        <select value={filterMode} onChange={e => setFilterMode(e.target.value)} className="p-2 border rounded">
                            <option value="year">By Year</option>
                            <option value="month">By Month</option>
                        </select>
                        <select value={year} onChange={e => setYear(e.target.value)} className="p-2 border rounded">
                            {Array.from({ length: 6 }, (_, i) => currentYear - i).map((y) => (
                                <option key={y} value={y}>{y}</option>
                            ))}
                        </select>
                        {filterMode === 'month' && (
                            <select value={month} onChange={e => setMonth(e.target.value)} className="p-2 border rounded">
                                {["January", "February", "March", "April", "May", "June",
                                    "July", "August", "September", "October", "November", "December"]
                                    .map((m, idx) => <option key={idx + 1} value={idx + 1}>{m}</option>)}
                            </select>
                        )}
                    </div>
                    <button
                        onClick={exportToExcel}
                        className="bg-indigo-500 text-white px-4 py-2 rounded hover:bg-indigo-600 text-sm"
                    >Export to Excel</button>
                </div>

                <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={revenueData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="month" />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="revenue" fill="#8884d8" />
                    </BarChart>
                </ResponsiveContainer>
            </div>

            {/* Trạng thái đơn hàng */}
            <div className="bg-white p-6 rounded-lg shadow-md">
                <h2 className="text-lg font-semibold mb-4">Order Status Distribution</h2>
                <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                        <Pie
                            data={orderStatusData}
                            dataKey="count"
                            nameKey="status"
                            cx="50%"
                            cy="50%"
                            outerRadius={100}
                            fill="#8884d8"
                            label
                        >
                            {orderStatusData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={["#8884d8", "#82ca9d", "#ffc658", "#ff7f50", "#a28be0"][index % 5]} />
                            ))}
                        </Pie>
                        <Legend />
                    </PieChart>
                </ResponsiveContainer>
            </div>

            {/* Biểu đồ tuyến doanh thu theo ngày */}
            {filterMode === 'month' && (
                <div className="bg-white p-6 rounded-lg shadow-md">
                    <h2 className="text-lg font-semibold mb-4">Daily Revenue (Line Chart)</h2>
                    <ResponsiveContainer width="100%" height={300}>
                        <LineChart data={dailyRevenueData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="day" />
                            <YAxis />
                            <Tooltip />
                            <Line type="monotone" dataKey="revenue" stroke="#00bcd4" />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            )}

            {/* Top 5 sản phẩm bán chạy */}
            <div className="bg-white p-6 rounded-lg shadow-md">
                <h2 className="text-lg font-semibold mb-4">Top 5 Best-Selling Products</h2>
                <table className="w-full text-sm border">
                    <thead className="bg-gray-100">
                        <tr>
                            <th className="p-2 text-left">Product</th>
                            <th className="p-2 text-right">Quantity Sold</th>
                        </tr>
                    </thead>
                    <tbody>
                        {topProducts.map((item, index) => (
                            <tr key={index} className="border-t">
                                <td className="p-2">{item.name}</td>
                                <td className="p-2 text-right">{item.count}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Dashboard;
