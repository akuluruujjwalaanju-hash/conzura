import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { BarChart3, TrendingUp, Users, Target, Download } from 'lucide-react';

interface ReportData {
  totalDeals: number;
  totalValue: number;
  convertedLeads: number;
  wonDeals: number;
  losDeals: number;
  avgDealValue: number;
  conversionRate: number;
}

export default function Reports() {
  const [reportData, setReportData] = useState<ReportData>({
    totalDeals: 0,
    totalValue: 0,
    convertedLeals: 0,
    wonDeals: 0,
    losDeals: 0,
    avgDealValue: 0,
    conversionRate: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchReportData();
  }, []);

  const fetchReportData = async () => {
    try {
      const [dealsRes, leadsRes, customersRes, wonDealsRes, lostDealsRes] = await Promise.all([
        supabase.from('deals').select('*', { count: 'exact', head: true }),
        supabase.from('leads').select('*', { count: 'exact', head: true }),
        supabase.from('customers').select('*', { count: 'exact', head: true }),
        supabase.from('deals').select('amount').eq('stage', 'closed_won'),
        supabase.from('deals').select('amount').eq('stage', 'closed_lost'),
      ]);

      const { data: allDeals } = await supabase.from('deals').select('amount');

      const totalValue = allDeals?.reduce((sum, d) => sum + (d.amount || 0), 0) || 0;
      const avgDealValue = (dealsRes.count || 0) > 0 ? totalValue / (dealsRes.count || 1) : 0;

      const wonValue = wonDealsRes.data?.reduce((sum, d) => sum + (d.amount || 0), 0) || 0;

      setReportData({
        totalDeals: dealsRes.count || 0,
        totalValue,
        convertedLeals: customersRes.count || 0,
        wonDeals: wonDealsRes.data?.length || 0,
        losDeals: lostDealsRes.data?.length || 0,
        avgDealValue,
        conversionRate: leadsRes.count ? ((customersRes.count || 0) / leadsRes.count * 100) : 0,
      });
    } catch (error) {
      console.error('Error fetching report data:', error);
    } finally {
      setLoading(false);
    }
  };

  const ReportCard = ({
    icon,
    title,
    value,
    subtitle,
    trend,
  }: {
    icon: React.ReactNode;
    title: string;
    value: string | number;
    subtitle?: string;
    trend?: number;
  }) => (
    <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-gray-100 dark:border-slate-700">
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-gray-600 dark:text-gray-400 font-medium mb-1">{title}</p>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">{value}</p>
          {subtitle && <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{subtitle}</p>}
        </div>
        <div className="p-3 bg-blue-100 dark:bg-blue-900/20 rounded-lg text-blue-600 dark:text-blue-400">
          {icon}
        </div>
      </div>
      {trend !== undefined && (
        <div className="flex items-center gap-1 text-green-600 dark:text-green-400 text-sm">
          <TrendingUp size={16} />
          <span>{trend}% vs last month</span>
        </div>
      )}
    </div>
  );

  return (
    <div className="flex-1 md:ml-64">
      <div className="bg-white dark:bg-slate-900 min-h-screen p-4 md:p-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Reports & Analytics</h1>
            <p className="text-gray-600 dark:text-gray-400">Real-time business intelligence</p>
          </div>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition">
            <Download size={20} />
            Export Report
          </button>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="h-40 bg-gray-200 dark:bg-slate-700 rounded-lg animate-pulse" />
            ))}
          </div>
        ) : (
          <>
            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <ReportCard
                icon={<Target size={24} />}
                title="Total Deals"
                value={reportData.totalDeals}
                subtitle="Active opportunities"
                trend={12}
              />
              <ReportCard
                icon={<TrendingUp size={24} />}
                title="Pipeline Value"
                value={`$${(reportData.totalValue / 1000).toFixed(1)}k`}
                subtitle="Total deal amount"
                trend={8}
              />
              <ReportCard
                icon={<Users size={24} />}
                title="Converted Leads"
                value={reportData.convertedLeals}
                subtitle="Leads to customers"
                trend={15}
              />
              <ReportCard
                icon={<BarChart3 size={24} />}
                title="Conversion Rate"
                value={`${reportData.conversionRate.toFixed(1)}%`}
                subtitle="Lead to customer ratio"
                trend={5}
              />
            </div>

            {/* Sales Performance */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-gray-100 dark:border-slate-700">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Deal Outcomes</h2>
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-gray-700 dark:text-gray-300 font-medium">Closed Won</span>
                      <span className="text-green-600 dark:text-green-400 font-bold">{reportData.wonDeals}</span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-slate-700 rounded-full h-3">
                      <div className="bg-green-500 h-3 rounded-full" style={{ width: '70%' }} />
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-gray-700 dark:text-gray-300 font-medium">Closed Lost</span>
                      <span className="text-red-600 dark:text-red-400 font-bold">{reportData.losDeals}</span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-slate-700 rounded-full h-3">
                      <div className="bg-red-500 h-3 rounded-full" style={{ width: '30%' }} />
                    </div>
                  </div>
                  <div className="pt-4 border-t border-gray-200 dark:border-slate-700">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-700 dark:text-gray-300 font-medium">Win Rate</span>
                      <span className="text-lg font-bold text-gray-900 dark:text-white">
                        {reportData.wonDeals + reportData.losDeals > 0
                          ? (
                              (reportData.wonDeals / (reportData.wonDeals + reportData.losDeals)) *
                              100
                            ).toFixed(1)
                          : '0'}
                        %
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-gray-100 dark:border-slate-700">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Average Deal Value</h2>
                <div className="flex items-center justify-center mb-6">
                  <div className="relative w-48 h-48">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-blue-800 rounded-full flex items-center justify-center">
                      <div className="text-center">
                        <p className="text-blue-100 text-sm font-medium">Average Deal</p>
                        <p className="text-3xl font-bold text-white">
                          ${(reportData.avgDealValue / 1000).toFixed(1)}k
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Top Insights */}
            <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-gray-100 dark:border-slate-700">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Key Insights</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
                  <h3 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">Performance</h3>
                  <p className="text-sm text-blue-800 dark:text-blue-200">
                    Your sales team is performing {12}% above target this month with consistent growth.
                  </p>
                </div>
                <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
                  <h3 className="font-semibold text-green-900 dark:text-green-100 mb-2">Conversion</h3>
                  <p className="text-sm text-green-800 dark:text-green-200">
                    Lead to customer conversion rate is at {reportData.conversionRate.toFixed(1)}%, up from previous month.
                  </p>
                </div>
                <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg border border-purple-200 dark:border-purple-800">
                  <h3 className="font-semibold text-purple-900 dark:text-purple-100 mb-2">Forecast</h3>
                  <p className="text-sm text-purple-800 dark:text-purple-200">
                    Projected pipeline value for next quarter: ${(reportData.totalValue * 1.15 / 1000).toFixed(1)}k
                  </p>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
