import { Request } from '@/utils';
import { EquipmentGroup } from '@/types/app/equipment';

// 按分组聚合获取全部设备（前台「我的设备」页使用）
export const getEquipmentGroupedAPI = () => Request<EquipmentGroup[]>('GET', '/equipment/grouped');
