import { Welcome } from '@/components/welcome';
import { Steps } from '@/components/steps';
import React from 'react'
import { View, Text, ScrollView } from 'react-native';
import { Button } from '@/components/button';
import { router } from 'expo-router';

export default function Index() {
  return (
    <View style={{ flex: 1, padding: 20, gap: 40 }}>
      <Welcome />
      <Steps />
      <Button onPress={() => router.navigate('/home')}>
        <Button.Title>Começar</Button.Title>
      </Button>
    </View>
  );
}
