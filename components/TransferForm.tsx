import { useState } from 'react';
import { transferJPYC } from '../lib/web3';
import { useWalletStore, useTransactionStore } from '../lib/store';
import { Send } from 'lucide-react';

export default function TransferForm() {
  const [toAddress, setToAddress] = useState('');
  const [amount, setAmount] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState('');

  const { isConnected, address } = useWalletStore();
  const { addTransaction } = useTransactionStore();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!isConnected || !address) {
      setMessage('ウォレットを接続してください');
      return;
    }

    if (!toAddress || !amount) {
      setMessage('すべての項目を入力してください');
      return;
    }

    if (!/^0x[a-fA-F0-9]{40}$/.test(toAddress)) {
      setMessage('有効なアドレスを入力してください');
      return;
    }

    try {
      setIsLoading(true);
      setMessage('');

      const txHash = await transferJPYC(toAddress, amount);
      
      addTransaction({
        id: Date.now().toString(),
        hash: txHash || '',
        from: address,
        to: toAddress,
        amount,
        status: 'pending',
        timestamp: Date.now(),
      });

      setMessage(`送金完了！ハッシュ: ${txHash}`);
      setToAddress('');
      setAmount('');
    } catch (err: any) {
      setMessage(`エラー: ${err.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
      <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
        <Send size={18} className="text-green-600" />
        JPYC決済・送金
      </h3>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">
            宛先アドレス
          </label>
          <input
            type="text"
            value={toAddress}
            onChange={(e) => setToAddress(e.target.value)}
            placeholder="0x..."
            className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">
            金額 (JPYC)
          </label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0.00"
            step="0.01"
            min="0"
            className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all text-sm"
          />
        </div>

        <button
          type="submit"
          disabled={isLoading || !isConnected}
          className="w-full bg-green-600 text-white py-2.5 rounded-lg hover:bg-green-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed font-bold text-sm shadow-sm"
        >
          {isLoading ? '処理中...' : 'JPYCで支払う'}
        </button>
      </form>

      {message && (
        <div className={`mt-4 p-3 rounded-lg text-xs break-all ${
          message.startsWith('エラー') 
            ? 'bg-red-50 text-red-700 border border-red-100'
            : 'bg-green-50 text-green-700 border border-green-100'
        }`}>
          {message}
        </div>
      )}
    </div>
  );
}
