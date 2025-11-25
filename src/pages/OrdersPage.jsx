import { motion } from "framer-motion";
import Header from "../components/common/Header";
import Footer from "../components/common/Footer";
import StatCard from "../components/common/StatCard";
import DailyOrdersChart from "../components/orders/DailyOrdersChart";
import OrdersTable from "../components/orders/OrdersTable";
import OrdersDistributionChart from "../components/orders/OrdersDistributionChart";
import { CreditCard, DollarSign, ShoppingCart, TrendingUp } from "lucide-react";



const orderStats = {
	totalOrders: "1,234",
	pendingOrders: "56",
	completedOrders: "1,178",
	totalRevenue: "$98,765",
};

const OrdersPage = () => {
	return (
		<div className='flex-1 overflow-auto relative z-10'>
			<Header title='Orders' />

			<main className='max-w-7xl mx-auto py-6 px-4 lg:px-8'>
				{/* ORDER STATS */}
				<motion.div
					className='grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-8'
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 1 }}
				>
					<StatCard name='Total Revenue' icon={DollarSign} value={orderStats.totalRevenue} color='#6366F1' />
					<StatCard
						name='Avg. Order Value'
						icon={ShoppingCart}
						value={orderStats.totalOrders}
						color='#10B981'
					/>
					<StatCard
						name='Conversion Rate'
						icon={TrendingUp}
						value={orderStats.pendingOrders}
						color='#F59E0B'
					/>
					<StatCard name='Sales Growth' icon={CreditCard} value={orderStats.completedOrders} color='#EF4444' />
				</motion.div>

			

			<div className='grid grid-cols-1 lg:grid-cols-2 gap-8'>
			<DailyOrdersChart/>
			<OrdersDistributionChart/>
					</div>
					<OrdersTable/>
       
			</main>
			<Footer />
		</div>
	);
};
export default OrdersPage;