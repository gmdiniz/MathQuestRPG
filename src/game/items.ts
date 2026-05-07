export type ItemId = 'time_pause' | 'sparkle' | 'shield' | 'potion' | 'dica';

export interface Item {
  id: ItemId;
  icon: string;
  name: string;
  description: string;
  tint: string;
  bg: string;
}

export const ITEMS: Record<ItemId, Item> = {
  time_pause: {
    id: 'time_pause',
    icon: '⏳',
    name: 'Pausa',
    description: 'Pausa o timer por 5 segundos',
    tint: '#6D4AC9',
    bg: '#EFE9FA',
  },
  sparkle: {
    id: 'sparkle',
    icon: '✨',
    name: 'Centelha',
    description: '+20 XP de bônus imediato',
    tint: '#C8951B',
    bg: '#FBF1D5',
  },
  shield: {
    id: 'shield',
    icon: '🛡️',
    name: 'Escudo',
    description: 'Próximo erro não perde vida',
    tint: '#5535B5',
    bg: '#EFE9FA',
  },
  potion: {
    id: 'potion',
    icon: '🧪',
    name: 'Poção',
    description: 'Restaura 1 vida imediatamente',
    tint: '#2EAB7C',
    bg: '#D9F2E5',
  },
  dica: {
    id: 'dica',
    icon: '💡',
    name: 'Dica',
    description: 'Elimina 2 respostas erradas',
    tint: '#2EAB7C',
    bg: '#D9F2E5',
  },
};

// Ordered for display (slot order in HUD)
export const ITEM_SLOTS: ItemId[] = ['time_pause', 'sparkle', 'shield', 'potion', 'dica'];

export const DEFAULT_INVENTORY: Record<string, number> = {
  time_pause: 2,
  sparkle: 3,
  shield: 1,
  potion: 1,
};
