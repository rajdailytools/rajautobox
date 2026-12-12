import React from 'react';
import {
  Activity,
  Bike,
  Car,
  Disc,
  Fuel,
  Gauge,
  Landmark,
  Map,
  Scale,
  Shield,
  TrendingDown,
  Truck,
  Wallet,
  Wrench,
  Zap,
} from 'lucide-react';
import type { CategoryIconName } from '../data/categories';

export function CategoryIcon({
  name,
  className = 'w-5 h-5',
}: {
  name: CategoryIconName;
  className?: string;
}) {
  switch (name) {
    case 'car':
      return <Car className={className} />;
    case 'bike':
      return <Bike className={className} />;
    case 'gauge':
      return <Gauge className={className} />;
    case 'fuel':
      return <Fuel className={className} />;
    case 'wallet':
      return <Wallet className={className} />;
    case 'wrench':
      return <Wrench className={className} />;
    case 'landmark':
      return <Landmark className={className} />;
    case 'shield':
      return <Shield className={className} />;
    case 'scale':
      return <Scale className={className} />;
    case 'map':
      return <Map className={className} />;
    case 'disc':
      return <Disc className={className} />;
    case 'trending-down':
      return <TrendingDown className={className} />;
    case 'zap':
      return <Zap className={className} />;
    case 'activity':
      return <Activity className={className} />;
    case 'truck':
      return <Truck className={className} />;
    default:
      return <Car className={className} />;
  }
}
