import React from 'react';

export type PinColor = 'orange' | 'blue' | 'purple' | 'green' | 'red';

interface PushPinProps {
  color?: PinColor;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const PushPin: React.FC<PushPinProps> = ({
  color = 'orange',
  className = '',
  size = 'md'
}) => {
  const sizeMap = {
    sm: { pin: 'w-4 h-4', shadow: 'w-3.5 h-1.5 -bottom-1.5' },
    md: { pin: 'w-6 h-6', shadow: 'w-5 h-2.5 -bottom-2.5' },
    lg: { pin: 'w-8 h-8', shadow: 'w-7 h-3.5 -bottom-3.5' }
  };

  const colorClass = `pin-${color}`;
  const currentSize = sizeMap[size];

  return (
    <div className={`pushpin-container ${className}`}>
      {/* 3D Pin Head */}
      <div className={`pushpin-head ${colorClass} ${currentSize.pin}`}>
        {/* Specular highlight handled by CSS ::after */}
      </div>

      {/* Realistic Directional Drop Shadow on the surface beneath */}
      <div className={`pushpin-shadow ${currentSize.shadow}`} />
    </div>
  );
};
