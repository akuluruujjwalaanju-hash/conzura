import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { Deal } from '../types';
import { TrendingUp, Plus } from 'lucide-react';

export default function Pipeline() {
  const [deals, setDeals] = useState<Deal[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    deal_name: '',
    amount: '',
    stage: 'prospecting' as const,
    expected_close_date: '',
  });

  const stages = [
    { id: 'prospecting', label: 'Prospecting', color: 'from-blue-500 to-blue-600' },
    { id: 'negotiation', label: 'Negotiation', color: 'from-yellow-500 to-yellow-600' },
    { id: 'proposal', label: 'Proposal', color: 'from-purple-500 to-purple-600' },
    { id: 'closed_won', label: 'Closed Won', color: 'from-green-500 to-green-600' },
    { id: 'closed_lost', label: 'Closed Lost', color: 'from-red-500 to-red-600' },
  ];

  useEffect(() => {
    fetchDeals();
  }, []);

  const fetchDeals = async () => {
    try {
      const { data, error } = await supabase.from('deals').select('*');
      if (error) throw error;
      setDeals(data || []);
    } catch (error) {
      console.error('Error fetching deals:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateDeal = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const { error } = await supabase.from('deals').insert({
        ...formData,
        amount: parseFloat(formData.amount),
        probability: 50,
      });
      if (error) throw error;
      setFormData({
        deal_name: '',
        amount: '',
        stage: 'prospecting',
        expected_close_date: '',
      });
      setShowForm(false);
      await fetchDeals();
    } catch (error) {
      console.error('Error creating deal:', error);
    }
  };

  const getDealsByStage = (stage: string) => deals.filter((d) => d.stage === stage);
  const getTotalByStage = (stage: string) =>
    getDealsByStage(stage).reduce((sum, d) => sum + (d.amount || 0), 0);

  return (
    <div className="flex-1 md:ml-64">
      <div className="bg-white dark:bg-slate-900 min-h-screen p-4 md:p-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Sales Pipeline</h1>
            <p className="text-gray-600 dark:text-gray-400">Track deals through your sales funnel</p>
          </div>
          <button
            onClick={() => setShowForm(!showForm)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition"
          >
            <Plus size={20} />
            New Deal
          </button>
        </div>

        {/* Add Deal Form */}
        {showForm && (
          <div className="bg-white dark:bg-slate-800 rounded-xl p-6 mb-8 border border-gray-100 dark:border-slate-700">
            <form onSubmit={handleCreateDeal} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Deal Name"
                value={formData.deal_name}
                onChange={(e) => setFormData({ ...formData, deal_name: e.target.value })}
                className="px-4 py-2 rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
              <input
                type="number"
                placeholder="Amount ($)"
                value={formData.amount}
                onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                className="px-4 py-2 rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
              <select
                value={formData.stage}
                onChange={(e) => setFormData({ ...formData, stage: e.target.value as any })}
                className="px-4 py-2 rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {stages.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.label}
                  </option>
                ))}
              </select>
              <input
                type="date"
                value={formData.expected_close_date}
                onChange={(e) => setFormData({ ...formData, expected_close_date: e.target.value })}
                className="px-4 py-2 rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                type="submit"
                className="md:col-span-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition"
              >
                Create Deal
              </button>
            </form>
          </div>
        )}

        {/* Pipeline View */}
        {loading ? (
          <div className="space-y-4">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-32 bg-gray-200 dark:bg-slate-700 rounded-lg animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="space-y-6">
            {stages.map((stage) => {
              const stageDealss = getDealsByStage(stage.id);
              const total = getTotalByStage(stage.id);
              return (
                <div key={stage.id} className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-gray-100 dark:border-slate-700">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-semibold text-gray-900 dark:text-white">{stage.label}</h2>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                        {stageDealss.length} deal{stageDealss.length !== 1 ? 's' : ''}
                      </span>
                      <span className={`text-lg font-bold bg-gradient-to-r ${stage.color} bg-clip-text text-transparent`}>
                        ${(total / 1000).toFixed(1)}k
                      </span>
                    </div>
                  </div>

                  {stageDealss.length === 0 ? (
                    <div className="text-center py-8 text-gray-500 dark:text-gray-400">No deals in this stage</div>
                  ) : (
                    <div className="space-y-3">
                      {stageDealss.map((deal) => (
                        <div
                          key={deal.id}
                          className={`p-4 rounded-lg border-2 border-l-4 bg-gray-50 dark:bg-slate-700/50 border-gray-200 dark:border-slate-600 border-l-${stage.label.toLowerCase().replace(' ', '-')}-500 hover:shadow-md transition`}
                        >
                          <div className="flex items-start justify-between mb-2">
                            <h3 className="font-semibold text-gray-900 dark:text-white">{deal.deal_name}</h3>
                            <span className="text-lg font-bold text-gray-900 dark:text-white">
                              ${(deal.amount || 0).toLocaleString()}
                            </span>
                          </div>
                          {deal.expected_close_date && (
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              Close date: {new Date(deal.expected_close_date).toLocaleDateString()}
                            </p>
                          )}
                          <div className="mt-2 w-full bg-gray-200 dark:bg-slate-600 rounded-full h-2">
                            <div
                              className={`bg-gradient-to-r ${stage.color} h-2 rounded-full`}
                              style={{ width: `${deal.probability}%` }}
                            />
                          </div>
                          <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">{deal.probability}% probability</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            {/* Pipeline Summary */}
            <div className="bg-gradient-to-r from-blue-600 to-blue-800 dark:from-blue-900 dark:to-blue-950 rounded-xl p-6 text-white">
              <div className="flex items-center gap-3 mb-4">
                <TrendingUp size={24} />
                <h2 className="text-xl font-bold">Pipeline Summary</h2>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                {stages.map((stage) => {
                  const total = getTotalByStage(stage.id);
                  return (
                    <div key={stage.id} className="bg-white/10 dark:bg-white/5 rounded-lg p-4">
                      <p className="text-blue-100 dark:text-blue-200 text-sm mb-1">{stage.label}</p>
                      <p className="text-2xl font-bold">${(total / 1000).toFixed(1)}k</p>
                    </div>
                  );
                })}
              </div>
              <div className="mt-4 pt-4 border-t border-white/20">
                <p className="text-blue-100 dark:text-blue-200 text-sm mb-1">Total Pipeline Value</p>
                <p className="text-3xl font-bold">
                  ${(stages.reduce((sum, s) => sum + getTotalByStage(s.id), 0) / 1000).toFixed(1)}k
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
