import { router } from 'expo-router';

import type { alerts } from '@/data/business';

/** Opens the screen a business notification refers to. */
export function openAlert(to: (typeof alerts)[number]['to']) {
  if (to === 'intent') router.push({ pathname: '/business/intent/[id]', params: { id: 'd1' } });
  else if (to === 'chat') router.push({ pathname: '/business/chat/[id]', params: { id: 'd1' } });
  else if (to === 'plans') router.push('/business/plans');
  else router.push('/business/insights');
}
