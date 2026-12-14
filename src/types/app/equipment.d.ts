export interface Equipment {
  id: number;
  cateId: number;
  name: string;
  description?: string;
  image?: string;
  price?: string;
  color?: string;
  order?: number;
}

export interface EquipmentGroup {
  id: number;
  name: string;
  description?: string;
  order?: number;
  items: Equipment[];
}
