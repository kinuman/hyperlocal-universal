import { useState } from 'react';
import { useAppStore, useWalletStore } from '../lib/store';
import { MapPin, Coins, Clock, PlusCircle, History, Sun, Moon, CheckCircle2, AlertCircle } from 'lucide-react';
import TransferForm from './TransferForm';
import TransactionHistory from './TransactionHistory';
import { useTheme } from 'next-themes';
import { motion, AnimatePresence } from 'framer-motion';

export default function Sidebar() {
  const { tasks, addTask, currentLocation } = useAppStore();
  const { isConnected, address } = useWalletStore();
  const [activeTab, setActiveTab] = useState<'tasks' | 'pay' | 'history'>('tasks');
  const { theme, setTheme } = useTheme();
  
  // 新規おねがいフォームの状態
  const [newTitle, setNewTitle] = useState('');
  const [newReward, setNewReward] = useState('');
  const [isAdding, setIsAdding] = useState(false);

  const handleAddTask = () => {
    if (!newTitle || !newReward) return;
    
    const newTask = {
      id: Math.random().toString(36).substr(2, 9),
      title: newTitle,
      description: '新しく追加されたおねがいです。',
      reward: newReward,
      location: currentLocation || { lat: 35.6812, lng: 139.7671 },
      status: 'open' as const,
      author: address || '0xUnknown',
      timestamp: Date.now(),
    };
    
    addTask(newTask);
    setNewTitle('');
    setNewReward('');
    setIsAdding(false);
  };

  return (
    <div className="h-full flex flex-col bg-white dark:bg-gray-900 transition-colors duration-300 overflow-hidden font-sans">
      {/* Universal Header */}
      <div className="p-6 border-b border-gray-100 dark:border-gray-800 flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">
            HyperLocal
          </h2>
          <p className="text-xs text-gray-500 dark:text-gray-400 font-bold">
            みんなで助け合う、やさしい場所
          </p>
        </div>
        <button 
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          className="p-3 rounded-2xl bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:scale-110 transition-all"
          aria-label="テーマ切り替え"
        >
          {theme === 'dark' ? <Sun size={24} /> : <Moon size={24} />}
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto p-4 pb-24">
        <AnimatePresence mode="wait">
          {activeTab === 'tasks' && (
            <motion.div key="tasks" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-6">
              {/* Add Task Section - Universal Design */}
              <div className="bg-green-50 dark:bg-green-900/20 rounded-3xl p-6 border border-green-100 dark:border-green-900/30">
                <h3 className="text-lg font-black text-green-800 dark:text-green-400 mb-4 flex items-center gap-2">
                  <PlusCircle size={24} />
                  おねがいを頼む
                </h3>
                <div className="space-y-3">
                  <input 
                    type="text" 
                    placeholder="例：コーヒーを買ってきてほしい" 
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    className="w-full bg-white dark:bg-gray-800 border-2 border-green-200 dark:border-green-900/50 rounded-2xl px-4 py-3 text-base focus:outline-none focus:border-green-500 dark:text-white"
                  />
                  <div className="flex gap-2">
                    <input 
                      type="number" 
                      placeholder="お礼 (JPYC)" 
                      value={newReward}
                      onChange={(e) => setNewReward(e.target.value)}
                      className="flex-1 bg-white dark:bg-gray-800 border-2 border-green-200 dark:border-green-900/50 rounded-2xl px-4 py-3 text-base focus:outline-none focus:border-green-500 dark:text-white"
                    />
                    <button 
                      onClick={handleAddTask}
                      className="bg-green-600 hover:bg-green-700 text-white font-black px-6 py-3 rounded-2xl shadow-lg transition-all active:scale-95"
                    >
                      頼む
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between px-2">
                <h3 className="font-black text-gray-800 dark:text-gray-200 text-lg flex items-center gap-2">
                  <MapPin size={20} className="text-green-600" />
                  近くのおねがい
                </h3>
                <span className="text-sm font-black text-green-600 bg-green-50 dark:bg-green-900/30 px-3 py-1 rounded-full">
                  {tasks.length}件
                </span>
              </div>

              <div className="space-y-4">
                {tasks.map((task) => (
                  <div key={task.id} className="bg-white dark:bg-gray-800 rounded-3xl p-6 shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-all">
                    <div className="flex justify-between items-start mb-3">
                      <h4 className="font-black text-gray-900 dark:text-white text-lg">
                        {task.title}
                      </h4>
                      <span className="text-green-600 dark:text-green-400 text-xl font-black">
                        {task.reward} <span className="text-xs">JPYC</span>
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400 font-bold">
                      <div className="flex items-center gap-1">
                        <Clock size={16} />
                        <span>あと15分</span>
                      </div>
                      <div className="flex items-center gap-1 text-blue-600 dark:text-blue-400">
                        <CheckCircle2 size={16} />
                        <span>あんしん決済</span>
                      </div>
                    </div>
                    <button className="w-full mt-4 bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white font-black py-3 rounded-2xl hover:bg-green-600 hover:text-white transition-all">
                      助ける
                    </button>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'pay' && (
            <motion.div key="pay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <div className="bg-blue-50 dark:bg-blue-900/20 rounded-3xl p-6 mb-6 border border-blue-100 dark:border-blue-900/30">
                <h4 className="text-blue-800 dark:text-blue-400 text-lg font-black mb-2 flex items-center gap-2">
                  <Coins size={24} />
                  お礼を払う
                </h4>
                <p className="text-sm text-blue-600 dark:text-blue-300 font-bold leading-relaxed">
                  助けてくれた人にお礼を送りましょう。
                </p>
              </div>
              <TransferForm />
            </motion.div>
          )}

          {activeTab === 'history' && (
            <motion.div key="history" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <TransactionHistory />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Universal Bottom Tab Bar */}
      <div className="fixed bottom-0 left-0 right-0 lg:absolute h-20 bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800 flex items-center justify-around px-6 z-50">
        <button 
          onClick={() => setActiveTab('tasks')}
          className={`flex flex-col items-center gap-1 transition-all ${activeTab === 'tasks' ? 'text-green-600 scale-110' : 'text-gray-400'}`}
        >
          <MapPin size={28} />
          <span className="text-[10px] font-black">おねがい</span>
        </button>
        <button 
          onClick={() => setActiveTab('pay')}
          className={`flex flex-col items-center gap-1 transition-all ${activeTab === 'pay' ? 'text-green-600 scale-110' : 'text-gray-400'}`}
        >
          <Coins size={28} />
          <span className="text-[10px] font-black">払う</span>
        </button>
        <button 
          onClick={() => setActiveTab('history')}
          className={`flex flex-col items-center gap-1 transition-all ${activeTab === 'history' ? 'text-green-600 scale-110' : 'text-gray-400'}`}
        >
          <History size={28} />
          <span className="text-[10px] font-black">履歴</span>
        </button>
      </div>
    </div>
  );
}
