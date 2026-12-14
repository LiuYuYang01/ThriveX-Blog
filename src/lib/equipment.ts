import { cacheLife, cacheTag } from 'next/cache';

import { getEquipmentGroupedAPI } from '@/api/equipment';
import { CACHE_TAGS } from '@/lib/cache-tags';
import { EquipmentGroup } from '@/types/app/equipment';

// 我的设备：后台增删改后通过 equipment 缓存标签刷新
export async function getEquipmentGroupedCacheAPI() {
  'use cache';
  cacheLife('config');
  cacheTag(CACHE_TAGS.equipment);

  const { data } = await getEquipmentGroupedAPI();
  return (data ?? []) as EquipmentGroup[];
}
