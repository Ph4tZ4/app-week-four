import React from 'react';
import { VStack } from '@/components/ui/vstack';
import { Heading } from '@/components/ui/heading';
import { Text } from '@/components/ui/text';
import {
  Table,
  TableHeader,
  TableBody,
  TableHead,
  TableRow,
  TableData,
} from '@/components/ui/table';
import { ScrollView } from '@/components/ui/scroll-view';
import { SafeAreaView } from '@/components/ui/safe-area-view';
import { HStack } from '@/components/ui/hstack';
import { Ionicons } from '@expo/vector-icons';

interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  stock: number;
  icon: keyof typeof Ionicons.glyphMap;
}

const products: Product[] = [
  {
    id: 1,
    name: 'iPhone 15 Pro',
    price: 42900,
    category: 'สมาร์ทโฟน',
    stock: 25,
    icon: 'phone-portrait',
  },
  {
    id: 2,
    name: 'MacBook Pro',
    price: 69900,
    category: 'แล็ปท็อป',
    stock: 12,
    icon: 'laptop',
  },
  {
    id: 3,
    name: 'AirPods Pro',
    price: 8990,
    category: 'หูฟัง',
    stock: 50,
    icon: 'headset',
  },
  {
    id: 4,
    name: 'iPad Air',
    price: 19900,
    category: 'แท็บเล็ต',
    stock: 30,
    icon: 'tablet-portrait',
  },
  {
    id: 5,
    name: 'Apple Watch',
    price: 12900,
    category: 'นาฬิกา',
    stock: 40,
    icon: 'watch',
  },
];

export default function List() {
  return (
    <SafeAreaView className="flex-1 bg-background-50">
      <VStack space="lg" className="flex-1">
        <VStack space="sm" className="p-6 pb-4">
          <Heading size="2xl" className="text-typography-900">
            รายการสินค้า
          </Heading>
          <Text size="sm" className="text-typography-500">
            ข้อมูลสินค้าทั้งหมดในรูปแบบตาราง
          </Text>
        </VStack>

        <ScrollView className="flex-1">
          <Table className="w-full">
            <TableHeader>
              <TableRow>
                <TableHead className="w-[50px]">
                  <Text size="sm" bold className="text-typography-900">
                    #
                  </Text>
                </TableHead>
                <TableHead className="flex-1">
                  <Text size="sm" bold className="text-typography-900">
                    สินค้า
                  </Text>
                </TableHead>
                <TableHead className="w-[100px]">
                  <Text size="sm" bold className="text-typography-900">
                    หมวดหมู่
                  </Text>
                </TableHead>
                <TableHead className="w-[110px]">
                  <Text size="sm" bold className="text-typography-900">
                    ราคา
                  </Text>
                </TableHead>
                <TableHead className="w-[90px]">
                  <Text size="sm" bold className="text-typography-900">
                    สต็อก
                  </Text>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {products.map((product, index) => (
                <TableRow key={product.id}>
                  <TableData className="w-[50px]">
                    <HStack space="sm" className="items-center">
                      <Ionicons
                        name={product.icon}
                        size={18}
                        color="#6366f1"
                      />
                      <Text size="sm" className="text-typography-700">
                        {index + 1}
                      </Text>
                    </HStack>
                  </TableData>
                  <TableData className="flex-1">
                    <Text size="sm" className="text-typography-900">
                      {product.name}
                    </Text>
                  </TableData>
                  <TableData className="w-[100px]">
                    <Text size="sm" className="text-typography-600">
                      {product.category}
                    </Text>
                  </TableData>
                  <TableData className="w-[110px]">
                    <Text
                      size="sm"
                      className="text-primary-600 font-semibold"
                    >
                      ฿{product.price.toLocaleString()}
                    </Text>
                  </TableData>
                  <TableData className="w-[90px]">
                    <HStack space="xs" className="items-center">
                      <Text
                        size="sm"
                        className={
                          product.stock > 20
                            ? 'text-success-600'
                            : 'text-warning-600'
                        }
                      >
                        {product.stock}
                      </Text>
                      <Text size="xs" className="text-typography-500">
                        ชิ้น
                      </Text>
                    </HStack>
                  </TableData>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </ScrollView>
      </VStack>
    </SafeAreaView>
  );
}

