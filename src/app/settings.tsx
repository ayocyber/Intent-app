import Constants from 'expo-constants';
import { useState } from 'react';

import { Row, TitleHeader } from '@/components/biz';
import { Option, OptionList, Sheet } from '@/components/Sheet';
import { Button, Card, IconName, Pill, Screen, SectionTitle, T } from '@/components/ui';
import { Prefs, useApp } from '@/data/store';
import { colors } from '@/theme';

type Key = 'city' | keyof Prefs;

const prefs: { key: Key; icon: IconName; title: string; sub: string; options: Option[] }[] = [
  { key: 'city', icon: 'location', title: 'Location Preferences', sub: 'Set your default location', options: ['Lagos', 'Abuja', 'Port Harcourt', 'Ibadan'].map((label) => ({ label })) },
  {
    key: 'reach', icon: 'earth', title: 'Match Reach', sub: 'Choose local, national or international',
    options: [
      { label: 'Local', sub: 'Respondents in your area' },
      { label: 'National', sub: 'Respondents across your country' },
      { label: 'International', sub: 'Respondents from other countries' },
    ],
  },
  { key: 'currency', icon: 'cash', title: 'Currency', sub: 'Choose your preferred currency', options: [{ label: 'NGN (₦)' }, { label: 'USD ($)', soon: true }, { label: 'GBP (£)', soon: true }] },
  { key: 'appearance', icon: 'color-palette', title: 'Appearance', sub: 'Choose your theme', options: [{ label: 'Light' }, { label: 'Dark', soon: true }, { label: 'Auto', soon: true }] },
  { key: 'language', icon: 'language', title: 'Language', sub: 'Choose your language', options: [{ label: 'English' }, { label: 'French', soon: true }] },
  { key: 'region', icon: 'globe', title: 'Region', sub: 'Set your country or region', options: [{ label: 'Nigeria' }, { label: 'Ghana', soon: true }, { label: 'United Kingdom', soon: true }] },
];

export default function Settings() {
  const { draft, setDraft, prefs: saved, setPrefs } = useApp();
  const [open, setOpen] = useState(false);
  const [about, setAbout] = useState(false);
  const [current, setCurrent] = useState(prefs[0]);
  const valueOf = (k: Key) => (k === 'city' ? draft.city : saved[k]);

  const pick = (label: string) => {
    if (current.key === 'city') setDraft({ city: label });
    else setPrefs({ [current.key]: label });
    setOpen(false);
  };

  return (
    <Screen>
      <TitleHeader title="Settings" sub="Manage your preferences and personalise your Intent experience." right={false} />

      <SectionTitle style={{ marginTop: 10 }}>Preferences</SectionTitle>
      <Card style={{ paddingVertical: 4 }}>
        {prefs.map((p, i) => (
          <Row
            key={p.key}
            icon={p.icon}
            title={p.title}
            sub={p.sub}
            value={<Pill label={valueOf(p.key)} tone={p.key === 'appearance' ? 'yellow' : 'grey'} />}
            onPress={() => { setCurrent(p); setOpen(true); }}
            last={i === prefs.length - 1}
          />
        ))}
      </Card>

      <SectionTitle>Support & Legal</SectionTitle>
      <Card style={{ paddingVertical: 4 }}>
        <Row icon="headset" title="Help & Support" />
        <Row icon="document-text" title="Terms of Service" />
        <Row icon="shield-checkmark" title="Privacy Policy" />
        <Row icon="information-circle" title="About Intent" onPress={() => setAbout(true)} last />
      </Card>

      <Sheet visible={open} title={current.title} onClose={() => setOpen(false)}>
        <OptionList options={current.options} value={valueOf(current.key)} onPick={pick} />
      </Sheet>
      <Sheet visible={about} title="About Intent" onClose={() => setAbout(false)}>
        <T color={colors.textMuted}>Tell Intent what you need. We find the right people to make it happen.</T>
        <T w="semibold" color={colors.navy}>Version {Constants.expoConfig?.version ?? '1.0.0'}</T>
        <Button label="Close" icon={null} size="md" onPress={() => setAbout(false)} />
      </Sheet>
    </Screen>
  );
}
