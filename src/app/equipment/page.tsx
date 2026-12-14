import { Metadata } from 'next';
import { connection } from 'next/server';
import { FiTag, FiArrowUpRight, FiLayers, FiInbox } from 'react-icons/fi';

import OptimizedImage from '@/components/OptimizedImage';
import { getEquipmentGroupedCacheAPI } from '@/lib/equipment';
import { EquipmentGroup } from '@/types/app/equipment';

export const metadata: Metadata = {
  title: '🔭 我的设备 - 工欲善其事必先利其器',
  description: '🔭 分享我的生产力工具',
};

const DEFAULT_COLOR = '#f4f4f5';

export default async () => {
  await connection();
  const groups = await getEquipmentGroupedCacheAPI();

  const safeList: EquipmentGroup[] = (groups ?? []).map((group) => ({
    id: group.id,
    name: group.name || '未命名分组',
    description: group.description || '',
    order: group.order,
    items: (group.items ?? []).map((item) => ({
      ...item,
      name: item.name || '未命名设备',
      description: item.description || '暂无描述',
      image: item.image || '',
      price: item.price != null ? String(item.price) : '',
      color: item.color || DEFAULT_COLOR,
    })),
  }));

  return (
    <div className="relative min-h-screen bg-zinc-50 dark:bg-[#0a0a0a] font-sans selection:bg-primary/30">
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(148,163,184,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.08)_1px,transparent_1px)] bg-size-[32px_32px] mask-[radial-gradient(ellipse_80%_80%_at_50%_0%,#000_70%,transparent_100%)]" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] rounded-full bg-primary/10 blur-[120px] dark:bg-primary/15" />
        <div className="absolute top-1/4 right-[-10%] w-96 h-96 rounded-full bg-violet-500/10 blur-[100px]" />
        <div className="absolute bottom-1/4 left-[-10%] w-80 h-80 rounded-full bg-cyan-500/10 blur-[100px]" />
      </div>

      <div className="relative z-10 pt-24 pb-20">
        <div className="w-[90%] lg:w-[1200px] mx-auto text-center mb-20">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100 mb-6 pt-6 md:pt-12">我的设备库</h1>
          <div className="text-lg md:text-xl text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto leading-relaxed">
            <p className="text-sm text-gray-400">工欲善其事，必先利其器</p>
          </div>
        </div>

        {safeList.length === 0 ? (
          <div className="w-[90%] lg:w-[1200px] mx-auto">
            <div className="flex flex-col items-center justify-center gap-3 rounded-3xl border border-dashed border-zinc-200 bg-white/60 py-24 text-zinc-400 dark:border-zinc-800 dark:bg-zinc-900/40">
              <FiInbox className="text-4xl" />
              <p className="text-sm">还没有添加设备，去后台「设备管理」添加吧</p>
            </div>
          </div>
        ) : (
          <div className="w-[90%] lg:w-[1200px] mx-auto space-y-28">
            {safeList.map((group) => (
              <section key={group.id} className="scroll-mt-32">
                {/* 分类 Header */}
                <div className="mb-3 flex flex-col md:flex-row md:items-end justify-between border-b border-zinc-200 dark:border-zinc-800 pb-5">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <FiLayers className="text-primary text-2xl" />
                      <h2 className="text-2xl md:text-3xl font-bold text-zinc-900 dark:text-zinc-100 tracking-tight">{group.name}</h2>
                      <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-xs font-medium text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400">
                        {group.items.length}
                      </span>
                    </div>
                    <p className="text-zinc-500 dark:text-zinc-400 mt-2">{group.description}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
                  {group.items.map((item) => (
                    <div
                      key={item.id}
                      // 取消了边框变色，将 transition-all 改为具体的 transform 和 shadow 动画
                      className="group flex flex-col relative bg-white dark:bg-zinc-900 rounded-3xl overflow-hidden border border-zinc-200/80 dark:border-zinc-800/80 transition-[translate,box-shadow] duration-500 ease-out hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-primary/5"
                    >
                      <div className="relative h-56 flex items-center justify-center p-6 overflow-hidden" style={{ backgroundColor: item.color }}>
                        <div className="absolute inset-0 bg-linear-to-t from-black/20 to-white/10 mix-blend-overlay" />
                        <div className="absolute inset-0 bg-white/20 dark:bg-black/20 backdrop-blur-[2px]" />

                        {item.image ? (
                          <OptimizedImage
                            src={item.image}
                            alt={item.name}
                            fill
                            className="relative z-10 object-contain p-6 transition-[scale] duration-700 ease-out group-hover:scale-110"
                            sizes="(max-width: 768px) 50vw, 280px"
                          />
                        ) : (
                          <span className="relative z-10 text-5xl font-black text-black/10 dark:text-white/10">{item.name.slice(0, 1)}</span>
                        )}
                      </div>

                      <div className="p-6 flex flex-col flex-1 bg-white dark:bg-zinc-900">
                        <div className="flex-1">
                          <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-100 group-hover:text-primary transition-colors duration-300">{item.name}</h3>
                          <p className="text-zinc-500 dark:text-zinc-400 text-sm mt-3 line-clamp-2 leading-relaxed">{item.description}</p>
                        </div>

                        <div className="mt-6 pt-5 border-t border-zinc-100 dark:border-zinc-800/80 flex items-center justify-between">
                          <div className="flex items-center text-zinc-900 dark:text-zinc-100 font-semibold font-mono tracking-tight">
                            <FiTag className="mr-2 text-zinc-400 group-hover:text-primary transition-colors" />
                            <span className="text-xs mr-0.5">￥</span>
                            {item.price || '—'}
                          </div>

                          {/* 取消了 hover 背景变色，仅保留文字变色和旋转动画 */}
                          <span className="w-8 h-8 rounded-full bg-zinc-50 dark:bg-zinc-800 flex items-center justify-center text-zinc-400 group-hover:text-primary transition-[rotate] duration-300 group-hover:rotate-12">
                            <FiArrowUpRight size={16} />
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
