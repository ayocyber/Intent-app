import { BottomTabs } from '@/components/TabBar';

export default function PersonalTabs() {
  return (
    <BottomTabs
      items={[
        { name: 'home', title: 'Home', icon: 'home', iconOff: 'home-outline' },
        { name: 'intents', title: 'Intent', icon: 'flash', iconOff: 'flash-outline' },
        { name: 'chats', title: 'Chat', icon: 'chatbubbles', iconOff: 'chatbubbles-outline' },
        { name: 'profile', title: 'Profile', icon: 'person', iconOff: 'person-outline' },
      ]}
    />
  );
}
