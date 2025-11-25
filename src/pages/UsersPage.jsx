import Header from "../components/common/Header";
import Footer from "../components/common/Footer";
import { motion } from "framer-motion";
import StatCard from "../components/common/StatCard";
import UsersTable from "../components/users/UsersTable";
import UserGrowthChart from "../components/users/UserGrowthChart";
import UserActivityHeatMap from "../components/users/UserActivityHeatMap";
import UserDemographicsChart from "../components/users/UserDemographicsChart";

import { UserCheck, UserPlus, UsersIcon, UserX } from "lucide-react";


const userStats = {
	totalUsers: 152845,
	newUsersToday: 243,
	activeUsers: 98520,
	churnRate: "2.4%",
};

const UsersPage = () => {
	return (
		<div className='h-full w-full flex flex-col '>
			<Header title="Users" />

			<main className='max-w-7xl mx-auto py-6 px-4 lg:px-8'>

				{/* STATS */}
				<motion.div
					className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-8"
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 1 }}
				>

					<StatCard
						name='Total Users'
						icon={UsersIcon}
						value={userStats.totalUsers.toLocaleString()}
						color='#6366F1'
					/>
					<StatCard name='New Users Today' icon={UserPlus} value={userStats.newUsersToday} color='#10B981' />
					<StatCard
						name='Active Users'
						icon={UserCheck}
						value={userStats.activeUsers.toLocaleString()}
						color='#F59E0B'
					/>
					<StatCard name='Churn Rate' icon={UserX} value={userStats.churnRate} color='#EF4444' />


				</motion.div>

				<UsersTable />

				<div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
					<UserGrowthChart />
					<UserActivityHeatMap/>
					<UserDemographicsChart />
				</div>
			</main>
			<Footer />
		</div>
	);
};

export default UsersPage;
