import orderModel from "../models/orderModel.js";
import userModel from "../models/userModel.js";

// Tổng quan dashboard
export const getAdminSummary = async (req, res) => {
    try {
        const orders = await orderModel.find();
        const totalRevenue = orders.reduce((sum, o) => sum + o.amount, 0);
        const totalOrders = orders.length;
        const totalUsers = await userModel.countDocuments();

        res.json({ success: true, totalRevenue, totalOrders, totalUsers });
    } catch (err) {
        res.json({ success: false, message: err.message });
    }
};

// Doanh thu theo năm hoặc theo tháng
export const getRevenueByDate = async (req, res) => {
    try {
        const year = parseInt(req.query.year);
        const month = req.query.month ? parseInt(req.query.month) : null;

        const orders = await orderModel.find();
        const filtered = orders.filter(order => {
            const date = new Date(order.date);
            return date.getFullYear() === year && (!month || date.getMonth() + 1 === month);
        });

        if (month) {
            const revenue = filtered.reduce((sum, o) => sum + o.amount, 0);
            const monthName = new Date(2000, month - 1).toLocaleString('default', { month: 'short' });
            return res.json({ success: true, revenue: { month: monthName, revenue } });
        } else {
            const monthlyRevenue = Array(12).fill(0);
            filtered.forEach(order => {
                const date = new Date(order.date);
                monthlyRevenue[date.getMonth()] += order.amount;
            });
            const revenue = monthlyRevenue.map((rev, i) => ({
                month: new Date(2000, i).toLocaleString('default', { month: 'short' }),
                revenue: rev
            }));
            res.json({ success: true, revenue });
        }
    } catch (err) {
        res.json({ success: false, message: err.message });
    }
};

// Thống kê trạng thái đơn hàng dạng biểu đồ tròn
export const getOrderStatusStats = async (req, res) => {
    try {
        const orders = await orderModel.find();
        const statusCounts = {};

        orders.forEach(order => {
            const status = order.status || 'Unknown';
            statusCounts[status] = (statusCounts[status] || 0) + 1;
        });

        const result = Object.entries(statusCounts).map(([status, count]) => ({
            status,
            count
        }));

        res.json({ success: true, data: result });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
};

// Doanh thu theo ngày (biểu đồ tuyến)
export const getDailyRevenue = async (req, res) => {
    try {
        const year = parseInt(req.query.year);
        const month = parseInt(req.query.month);

        const orders = await orderModel.find();
        const filtered = orders.filter(order => {
            const date = new Date(order.date);
            return date.getFullYear() === year && date.getMonth() + 1 === month;
        });

        const dailyMap = {};
        filtered.forEach(order => {
            const day = new Date(order.date).getDate();
            dailyMap[day] = (dailyMap[day] || 0) + order.amount;
        });

        const result = Array.from({ length: 31 }, (_, i) => ({
            day: `${i + 1}`,
            revenue: dailyMap[i + 1] || 0
        })).filter(item => parseInt(item.day) <= 31);

        res.json({ success: true, data: result });
    } catch (err) {
        res.json({ success: false, message: err.message });
    }
};

// Top 5 sản phẩm bán chạy
export const getTopProducts = async (req, res) => {
    try {
        const orders = await orderModel.find();
        const productCount = {};

        orders.forEach(order => {
            order.items?.forEach(item => {
                const name = item.name || 'Unknown';
                productCount[name] = (productCount[name] || 0) + item.quantity;
            });
        });

        const sorted = Object.entries(productCount)
            .map(([name, count]) => ({ name, count }))
            .sort((a, b) => b.count - a.count)
            .slice(0, 5);

        res.json({ success: true, products: sorted });
    } catch (err) {
        res.json({ success: false, message: err.message });
    }
};

