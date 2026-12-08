import React from 'react';
import { BorderFlowerCluster } from './FloralAssets';

interface PalaceFloralWorldProps {
  active: boolean;
}

/**
 * Staggered botanical clusters overlapping the continuous golden rectangular
 * phone-frame border (matching Image 2's organic floral border aesthetic).
 */
export const PalaceFloralWorld: React.FC<PalaceFloralWorldProps> = ({ active }) => {
  if (!active) return null;

  return (
    <div className="phone-border-florals" aria-hidden="true">
      {/* Top Corners */}
      <BorderFlowerCluster
        side="left"
        className="phone-floral phone-floral--tl animate-sway-gentle"
      />
      <BorderFlowerCluster
        side="right"
        className="phone-floral phone-floral--tr animate-sway-slow-alt"
      />

      {/* Mid-Upper & Mid-Lower Edge Clusters */}
      <BorderFlowerCluster
        side="left"
        flipY
        className="phone-floral phone-floral--ml animate-sway-slow"
      />
      <BorderFlowerCluster
        side="right"
        flipY
        className="phone-floral phone-floral--mr animate-sway-gentle"
      />

      {/* Bottom Corners */}
      <BorderFlowerCluster
        side="left"
        flipY
        className="phone-floral phone-floral--bl animate-sway-slow-alt"
      />
      <BorderFlowerCluster
        side="right"
        flipY
        className="phone-floral phone-floral--br animate-sway-slow"
      />
    </div>
  );
};
