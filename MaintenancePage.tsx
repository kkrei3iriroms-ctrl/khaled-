import { Wrench } from 'lucide-react';

export default function MaintenancePage() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-[#050505]" dir="rtl">
      <div className="max-w-md w-full bg-[#0a0a0a] border border-white/10 rounded-3xl p-8 text-center">
        <div className="w-20 h-20 bg-yellow-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
          <Wrench className="w-10 h-10 text-yellow-500" />
        </div>
        <h1 className="text-2xl font-bold text-white mb-4">الموقع متوقف مؤقتاً</h1>
        <p className="text-gray-400">
          نعتذر عن الإزعاج، الموقع متوقف حالياً بسبب أعمال الصيانة والتحديث.
          سنعود قريباً بإذن الله، شكراً لصبركم وتفهمكم.
        </p>
        <a
          href="https://t.me/oyy_k"
          className="inline-block mt-6 text-blue-400 font-bold"
        >
          @oyy_k
        </a>
      </div>
    </div>
  );
}
