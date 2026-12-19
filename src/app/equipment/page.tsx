import { Metadata } from 'next';
import { connection } from 'next/server';
import { FiInbox } from 'react-icons/fi';

import { getEquipmentGroupedCacheAPI } from '@/lib/equipment';
import { EquipmentGroup } from '@/types/app/equipment';

import EquipmentCard from './components/EquipmentCard';

import './equipment.scss';

export const metadata: Metadata = {
  title: '🔭 我的设备 - 工欲善其事必先利其器',
  description: '🔭 分享我的生产力工具',
};

const DEFAULT_COLOR = '#f4f4f5';

const formatPrice = (raw?: string) => {
  if (!raw) return '';
  const value = Number(raw);
  if (!Number.isFinite(value) || value <= 0) return '';
  return value.toLocaleString('zh-CN');
};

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

  const totalItems = safeList.reduce((sum, group) => sum + group.items.length, 0);

  return (
    <div className="eq">
      <div className="eq__glow" aria-hidden />

      <header className="eq-hero">
        <p className="eq-hero__eyebrow">My Gear</p>
        <h1 className="eq-hero__title">我的设备库</h1>
        <p className="eq-hero__sub">工欲善其事，必先利其器</p>
        <div className="eq-hero__meta">
          <span>
            <b>{totalItems}</b>件设备
          </span>
          <span>
            <b>{safeList.length}</b>个分类
          </span>
        </div>
      </header>

      <div className="eq__shell">
        {safeList.length === 0 ? (
          <div className="eq-empty">
            <span className="eq-empty__icon">
              <FiInbox />
            </span>
            <p className="eq-empty__text">还没有添加设备，去后台「设备管理」添加吧</p>
          </div>
        ) : (
          safeList.map((group) => (
            <section key={group.id} className="eq-section">
              <div className="eq-section__bar">
                <div className="eq-section__head">
                  <h2 className="eq-section__title">{group.name}</h2>
                  <span className="eq-section__count">{group.items.length} 件</span>
                </div>
              </div>

              {group.description && <p className="eq-section__lead">{group.description}</p>}

              <div className="eq-grid">
                {group.items.map((item) => (
                  <EquipmentCard key={item.id} item={item} price={formatPrice(item.price)} />
                ))}
              </div>
            </section>
          ))
        )}

        {safeList.length > 0 && <p className="eq-foot">共 {totalItems} 件设备 · 持续更新中</p>}
      </div>
    </div>
  );
};
