import React from 'react';
import { VStack } from '@/components/ui/vstack';
import { HStack } from '@/components/ui/hstack';
import { Heading } from '@/components/ui/heading';
import { Text } from '@/components/ui/text';
import { Card } from '@/components/ui/card';
import { ScrollView } from '@/components/ui/scroll-view';
import { SafeAreaView } from '@/components/ui/safe-area-view';
import { Image } from '@/components/ui/image';
import { Ionicons } from '@expo/vector-icons';

export default function About() {
  return (
    <SafeAreaView className="flex-1 bg-background-50">
      <ScrollView className="flex-1">
        <VStack space="lg" className="p-6">
          <VStack space="md" className="items-center mt-8">
            <Card
              variant="filled"
              size="lg"
              className="w-64 h-64 items-center justify-center rounded-full overflow-hidden"
            >
              <Image
                source={require('@/assets/images/me.jpeg')}
                alt="Profile Picture"
                className="w-full h-full rounded-full"
                resizeMode="cover"
              />
            </Card>
            <Heading size="2xl" className="text-center">
              เกี่ยวกับฉัน
            </Heading>
            <Text size="md" className="text-typography-600 text-center">
              นักพัฒนาแอปพลิเคชันมือถือ
            </Text>
          </VStack>

          <Card variant="elevated" size="lg" className="w-full">
            <VStack space="lg" className="p-4">
              <VStack space="sm">
                <HStack space="sm" className="items-center">
                  <Ionicons name="person-outline" size={24} color="#6366f1" />
                  <Heading size="md" className="text-typography-900">
                    ข้อมูลส่วนตัว
                  </Heading>
                </HStack>
                <Text size="sm" className="text-typography-600 ml-8">
                  ชื่อ: กิตติภัทร สุวรรณศรี
                </Text>
                <Text size="sm" className="text-typography-600 ml-8">
                  อายุ: 19 ปี
                </Text>
                <Text size="sm" className="text-typography-600 ml-8">
                  ที่อยู่: เลย, ประเทศไทย
                </Text>
              </VStack>

              <VStack space="sm">
                <HStack space="sm" className="items-center">
                  <Ionicons name="school-outline" size={24} color="#6366f1" />
                  <Heading size="md" className="text-typography-900">
                    การศึกษา
                  </Heading>
                </HStack>
                <Text size="sm" className="text-typography-600 ml-8">
                  แผนกเทคโนโลยีสารสนเทศ
                </Text>
                <Text size="sm" className="text-typography-600 ml-8">
                  วิทยาลัยเทคนิคเลย
                </Text>
              </VStack>

              <VStack space="sm">
                <HStack space="sm" className="items-center">
                  <Ionicons name="code-outline" size={24} color="#6366f1" />
                  <Heading size="md" className="text-typography-900">
                    ทักษะ
                  </Heading>
                </HStack>
                <VStack space="xs" className="ml-8">
                  <Text size="sm" className="text-typography-600">
                    • React Native & Expo
                  </Text>
                  <Text size="sm" className="text-typography-600">
                    • TypeScript & JavaScript
                  </Text>
                  <Text size="sm" className="text-typography-600">
                    • Gluestack UI & Tailwind CSS
                  </Text>
                  <Text size="sm" className="text-typography-600">
                    • Node.js & Express
                  </Text>
                  <Text size="sm" className="text-typography-600">
                    • MongoDB & PostgreSQL
                  </Text>
                </VStack>
              </VStack>

              <VStack space="sm">
                <HStack space="sm" className="items-center">
                  <Ionicons name="heart-outline" size={24} color="#6366f1" />
                  <Heading size="md" className="text-typography-900">
                    ความสนใจ
                  </Heading>
                </HStack>
                <Text size="sm" className="text-typography-600 ml-8">
                  ฉันมีความสนใจในการพัฒนาแอปพลิเคชันมือถือที่ใช้งานง่าย
                  และมีประสบการณ์ที่ดีสำหรับผู้ใช้
                </Text>
              </VStack>
            </VStack>
          </Card>
        </VStack>
      </ScrollView>
    </SafeAreaView>
  );
}

