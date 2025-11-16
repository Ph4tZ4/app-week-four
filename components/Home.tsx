import React from 'react';
import { VStack } from '@/components/ui/vstack';
import { HStack } from '@/components/ui/hstack';
import { Heading } from '@/components/ui/heading';
import { Text } from '@/components/ui/text';
import { Card } from '@/components/ui/card';
import { ScrollView } from '@/components/ui/scroll-view';
import { SafeAreaView } from '@/components/ui/safe-area-view';
import { Button, ButtonText } from '@/components/ui/button';
import { Ionicons } from '@expo/vector-icons';

interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  icon: keyof typeof Ionicons.glyphMap;
}

const products: Product[] = [
  {
    id: 1,
    name: 'iPhone 15 Pro',
    price: 42900,
    description: 'สมาร์ทโฟนรุ่นล่าสุดจาก Apple พร้อมชิป A17 Pro',
    icon: 'phone-portrait',
  },
  {
    id: 2,
    name: 'MacBook Pro',
    price: 69900,
    description: 'แล็ปท็อปประสิทธิภาพสูงสำหรับงานครีเอทีฟ',
    icon: 'laptop',
  },
  {
    id: 3,
    name: 'AirPods Pro',
    price: 8990,
    description: 'หูฟังไร้สายพร้อมระบบ Active Noise Cancellation',
    icon: 'headset',
  },
  {
    id: 4,
    name: 'iPad Air',
    price: 19900,
    description: 'แท็บเล็ตอเนกประสงค์สำหรับงานและความบันเทิง',
    icon: 'tablet-portrait',
  },
  {
    id: 5,
    name: 'Apple Watch',
    price: 12900,
    description: 'นาฬิกาอัจฉริยะสำหรับติดตามสุขภาพและฟิตเนส',
    icon: 'watch',
  },
];

export default function Home() {
  return (
    <SafeAreaView className="flex-1 bg-background-50">
      <VStack space="lg" className="flex-1">
        <VStack space="sm" className="p-6 pb-4">
          <Heading size="2xl" className="text-typography-900">
            รายการสินค้า
          </Heading>
          <Text size="sm" className="text-typography-500">
            ค้นหาสินค้าที่คุณต้องการ
          </Text>
        </VStack>

        <ScrollView className="flex-1">
          <VStack space="md" className="p-6 pt-0">
            {products.map((product) => (
              <Card
                key={product.id}
                variant="elevated"
                size="lg"
                className="w-full"
              >
                <HStack space="md" className="items-center">
                  <Card
                    variant="filled"
                    size="md"
                    className="w-16 h-16 items-center justify-center"
                  >
                    <Ionicons
                      name={product.icon}
                      size={32}
                      color="#6366f1"
                    />
                  </Card>

                  <VStack space="xs" className="flex-1">
                    <Heading size="md" className="text-typography-900">
                      {product.name}
                    </Heading>
                    <Text size="sm" className="text-typography-500">
                      {product.description}
                    </Text>
                    <HStack space="sm" className="items-center mt-1">
                      <Text
                        size="lg"
                        className="text-primary-600 font-bold"
                      >
                        ฿{product.price.toLocaleString()}
                      </Text>
                    </HStack>
                  </VStack>

                  <Button
                    size="sm"
                    variant="solid"
                    action="primary"
                    className="ml-2"
                  >
                    <ButtonText>ซื้อ</ButtonText>
                  </Button>
                </HStack>
              </Card>
            ))}
          </VStack>
        </ScrollView>
      </VStack>
    </SafeAreaView>
  );
}
