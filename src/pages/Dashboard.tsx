import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../context/AuthContext';
import { TrendingUp, Users, Briefcase, BarChart3, Clock, Target } from 'lucide-react';

interface Stats {
  leads: number;
  customers: number;
  deals: number;
  pipelineValue: number;
  tasks: number;
  conversion: number;
}

export default function Dashboard() {
  const { profile } = useAuth();
  const [stats, setStats] = useState<Stats>({
    leads: 0,
    customers: 0,
    deals: 0,
    pipelineValue: 0,
    tasks: 0,
    conversion: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const [leadsRes, customersRes, dealsRes, tasksRes] = await Promise.all([
        supabase.from('leads').select('*', { count: 'exact', head: true }),
        supabase.from('customers').select('*', { count: 'exact', head: true }),
        supabase.from('deals').select('*', { count: 'exact', head: true }),
        supabase.from('tasks').select('*', { count: 'exact', head: true }),
      ]);

      const { data: dealsData } = await supabase
        .from('deals')
        .select('amount')
        .eq('stage', 'closed_won');

      const pipelineValue = dealsData?.reduce((sum, d) => sum + (d.amount || 0), 0) || 0;

      setStats({
        leads: leadsRes.count || 0,
        customers: customersRes.count || 0,
        deals: dealsRes.count || 0,
        pipelineValue,
        tasks: tasksRes.count || 0,
        conversion: leadsRes.count ? Math.round((customersRes.count || 0) / leadsRes.count * 100) : 0,
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const StatCard = ({
    icon,
    label,
    value,
    trend,
  }: {
    icon: React.ReactNode;
    label: string;
    value: string | number;
    trend?: number;
  }) => (
    <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-slate-700">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-blue-100 dark:bg-blue-900/20 rounded-lg text-blue-600 dark:text-blue-400">
            {icon}
          </div>
          <h3 className="text-gray-600 dark:text-gray-400 font-medium">{label}</h3>
        </div>
      </div>
      <p className="text-3xl font-bold text-gray-900 dark:text-white mb-2">{value}</p>
      {trend !== undefined && (
        <div className="flex items-center gap-1 text-green-600 dark:text-green-400 text-sm">
          <TrendingUp size={16} />
          <span>{trend}% this month</span>
        </div>
      )}
    </div>
  );

  return (
    <div className="flex-1 md:ml-64">
      <div className="bg-white dark:bg-slate-900 min-h-screen p-4 md:p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Welcome, {profile?.full_name}!
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Here's your sales overview for today
          </p>
        </div>

        {/* Stats Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="h-32 bg-gray-200 dark:bg-slate-700 rounded-xl animate-pulse"
              />
            ))}
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              <StatCard icon={<Briefcase size={24} />} label="Total Leads" value={stats.leads} />
              <StatCard icon={<Users size={24} />} label="Customers" value={stats.customers} />
              <StatCard icon={<Target size={24} />} label="Active Deals" value={stats.deals} />
              <StatCard
                icon={<BarChart3 size={24} />}
                label="Pipeline Value"
                value={`$${(stats.pipelineValue / 1000).toFixed(1)}k`}
              />
              <StatCard icon={<Clock size={24} />} label="Pending Tasks" value={stats.tasks} />
              <StatCard
                icon={<TrendingUp size={24} />}
                label="Conversion Rate"
                value={`${stats.conversion}%`}
              />
            </div>

            {/* Quick Actions */}
            <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-slate-700">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Quick Actions</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <button className="p-4 border-2 border-blue-200 dark:border-blue-900 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/20 transition text-blue-600 dark:text-blue-400 font-medium">
                  Add New Lead
                </button>
                <button className="p-4 border-2 border-green-200 dark:border-green-900 rounded-lg hover:bg-green-50 dark:hover:bg-green-900/20 transition text-green-600 dark:text-green-400 font-medium">
                  Add Customer
                </button>
                <button className="p-4 border-2 border-purple-200 dark:border-purple-900 rounded-lg hover:bg-purple-50 dark:hover:bg-purple-900/20 transition text-purple-600 dark:text-purple-400 font-medium">
                  Create Deal
                </button>
                <button className="p-4 border-2 border-orange-200 dark:border-orange-900 rounded-lg hover:bg-orange-50 dark:hover:bg-orange-900/20 transition text-orange-600 dark:text-orange-400 font-medium">
                  Schedule Task
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
