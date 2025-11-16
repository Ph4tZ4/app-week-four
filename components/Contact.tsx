import React, { useState } from 'react';
import { VStack } from '@/components/ui/vstack';
import { HStack } from '@/components/ui/hstack';
import { Heading } from '@/components/ui/heading';
import { Text } from '@/components/ui/text';
import { Input, InputField, InputIcon } from '@/components/ui/input';
import { Textarea, TextareaInput } from '@/components/ui/textarea';
import { Button, ButtonText } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ScrollView } from '@/components/ui/scroll-view';
import { SafeAreaView } from '@/components/ui/safe-area-view';
import { Ionicons } from '@expo/vector-icons';
import { Pressable } from '@/components/ui/pressable';

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = () => {
    if (!name || !email || !message) {
      alert('กรุณากรอกข้อมูลให้ครบถ้วน');
      return;
    }
    alert('ส่งข้อความสำเร็จ! เราจะติดต่อกลับในเร็วๆ นี้');
    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
  };

  return (
    <SafeAreaView className="flex-1 bg-background-50">
      <ScrollView className="flex-1">
        <VStack space="lg" className="p-6">
          <VStack space="md" className="items-center mt-8">
            <Ionicons name="mail" size={80} color="#6366f1" />
            <Heading size="2xl" className="text-center">
              ติดต่อเรา
            </Heading>
            <Text size="sm" className="text-typography-500 text-center">
              ส่งข้อความหาเราได้ที่นี่
            </Text>
          </VStack>

          <Card variant="elevated" size="lg" className="w-full">
            <VStack space="lg" className="p-4">
              <VStack space="md">
                <Text size="sm" className="text-typography-700">
                  ชื่อ-นามสกุล
                </Text>
                <Input variant="outline" size="md">
                  <InputIcon>
                    <Ionicons name="person-outline" size={20} color="#64748b" />
                  </InputIcon>
                  <InputField
                    placeholder="กรุณากรอกชื่อ-นามสกุล"
                    value={name}
                    onChangeText={setName}
                  />
                </Input>
              </VStack>

              <VStack space="md">
                <Text size="sm" className="text-typography-700">
                  อีเมล
                </Text>
                <Input variant="outline" size="md">
                  <InputIcon>
                    <Ionicons name="mail-outline" size={20} color="#64748b" />
                  </InputIcon>
                  <InputField
                    placeholder="กรุณากรอกอีเมล"
                    value={email}
                    onChangeText={setEmail}
                    keyboardType="email-address"
                    autoCapitalize="none"
                  />
                </Input>
              </VStack>

              <VStack space="md">
                <Text size="sm" className="text-typography-700">
                  เบอร์โทรศัพท์
                </Text>
                <Input variant="outline" size="md">
                  <InputIcon>
                    <Ionicons name="call-outline" size={20} color="#64748b" />
                  </InputIcon>
                  <InputField
                    placeholder="กรุณากรอกเบอร์โทรศัพท์"
                    value={phone}
                    onChangeText={setPhone}
                    keyboardType="phone-pad"
                  />
                </Input>
              </VStack>

              <VStack space="md">
                <Text size="sm" className="text-typography-700">
                  ข้อความ
                </Text>
                <Textarea variant="default" size="md">
                  <TextareaInput
                    placeholder="กรุณากรอกข้อความที่ต้องการติดต่อ"
                    value={message}
                    onChangeText={setMessage}
                  />
                </Textarea>
              </VStack>

              <Button
                size="lg"
                variant="solid"
                action="primary"
                onPress={handleSubmit}
                className="mt-4"
              >
                <ButtonText>ส่งข้อความ</ButtonText>
              </Button>
            </VStack>
          </Card>

          <VStack space="md" className="mt-4">
            <Heading size="lg" className="text-typography-900">
              ช่องทางติดต่ออื่นๆ
            </Heading>
            <Card variant="outline" size="md" className="w-full">
              <VStack space="md" className="p-4">
                <HStack space="md" className="items-center">
                  <Ionicons name="mail" size={24} color="#6366f1" />
                  <VStack space="xs">
                    <Text size="sm" className="text-typography-500">
                      อีเมล
                    </Text>
                    <Text size="sm" className="text-typography-900">
                      67319010017@loeitech.ac.th
                    </Text>
                  </VStack>
                </HStack>

                <HStack space="md" className="items-center">
                  <Ionicons name="call" size={24} color="#6366f1" />
                  <VStack space="xs">
                    <Text size="sm" className="text-typography-500">
                      โทรศัพท์
                    </Text>
                    <Text size="sm" className="text-typography-900">
                      099-073-2424
                    </Text>
                  </VStack>
                </HStack>

                <HStack space="md" className="items-center">
                  <Ionicons name="location" size={24} color="#6366f1" />
                  <VStack space="xs">
                    <Text size="sm" className="text-typography-500">
                      ที่อยู่
                    </Text>
                    <Text size="sm" className="text-typography-900">
                      เลย, ประเทศไทย
                    </Text>
                  </VStack>
                </HStack>
              </VStack>
            </Card>
          </VStack>
        </VStack>
      </ScrollView>
    </SafeAreaView>
  );
}

