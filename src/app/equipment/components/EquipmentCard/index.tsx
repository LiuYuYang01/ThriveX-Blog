'use client';

import { useState } from 'react';

import OptimizedImage from '@/components/OptimizedImage';

import type { Equipment } from '@/types/app/equipment';

interface EquipmentCardProps {
  item: Equipment;
  price: string;
}

/**
 * 设备卡片
 * 图片加载失败时降级为「首字母」占位，避免出现破图图标
 */
export default function EquipmentCard({ item, price }: EquipmentCardProps) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <article className="eq-card">
      <div className="eq-card__media" style={{ backgroundColor: item.color || undefined }}>
        {item.image && !imageFailed ? (
          <OptimizedImage
            src={item.image}
            alt={item.name}
            fill
            className="eq-card__img"
            sizes="(max-width: 700px) 50vw, (max-width: 1024px) 33vw, 280px"
            onError={() => setImageFailed(true)}
          />
        ) : (
          <span className="eq-card__fallback" aria-hidden>
            {item.name.slice(0, 1)}
          </span>
        )}
      </div>

      <div className="eq-card__body">
        <h3 className="eq-card__name">{item.name}</h3>
        <p className="eq-card__desc">{item.description}</p>
        <span className={`eq-card__price${price ? '' : ' eq-card__price--empty'}`}>
          {price ? (
            <>
              <i>￥</i>
              {price}
            </>
          ) : (
            '价格未记录'
          )}
        </span>
      </div>
    </article>
  );
}
