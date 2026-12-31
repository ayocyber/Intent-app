import { BottomTabs } from '@/components/TabBar';

export default function BusinessTabs() {
  return (
    <BottomTabs
      items={[
        { name: 'index', title: 'Home', icon: 'home', iconOff: 'home-outline' },
        { name: 'activity', title: 'Intent', icon: 'flash', iconOff: 'flash-outline' },
        { name: 'chats', title: 'Chat', icon: 'chatbubbles', iconOff: 'chatbubbles-outline' },
        { name: 'account', title: 'Profile', icon: 'person', iconOff: 'person-outline' },
      ]}
    />
  );
}
