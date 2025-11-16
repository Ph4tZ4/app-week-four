import React, { useState } from 'react';
import { VStack } from '@/components/ui/vstack';
import { HStack } from '@/components/ui/hstack';
import { Heading } from '@/components/ui/heading';
import { Text } from '@/components/ui/text';
import { Input, InputField, InputIcon } from '@/components/ui/input';
import { Button, ButtonText } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ScrollView } from '@/components/ui/scroll-view';
import { SafeAreaView } from '@/components/ui/safe-area-view';
import { Ionicons } from '@expo/vector-icons';
import { Pressable } from '@/components/ui/pressable';

export default function Login() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleSubmit = () => {
    if (isSignUp) {
      if (password !== confirmPassword) {
        alert('รหัสผ่านไม่ตรงกัน');
        return;
      }
      alert('สมัครสมาชิกสำเร็จ!');
    } else {
      alert('เข้าสู่ระบบสำเร็จ!');
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-background-50">
      <ScrollView className="flex-1">
        <VStack space="lg" className="p-6">
          <VStack space="md" className="items-center mt-8">
            <Ionicons name="person-circle" size={80} color="#6366f1" />
            <Heading size="2xl" className="text-center">
              {isSignUp ? 'สมัครสมาชิก' : 'เข้าสู่ระบบ'}
            </Heading>
            <Text size="sm" className="text-typography-500 text-center">
              {isSignUp
                ? 'สร้างบัญชีใหม่เพื่อเริ่มต้นใช้งาน'
                : 'ยินดีต้อนรับกลับมา'}
            </Text>
          </VStack>

          <Card variant="elevated" size="lg" className="w-full">
            <VStack space="lg" className="p-4">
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
                  รหัสผ่าน
                </Text>
                <Input variant="outline" size="md">
                  <InputIcon>
                    <Ionicons name="lock-closed-outline" size={20} color="#64748b" />
                  </InputIcon>
                  <InputField
                    placeholder="กรุณากรอกรหัสผ่าน"
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry={!showPassword}
                  />
                  <Pressable
                    onPress={() => setShowPassword(!showPassword)}
                    className="p-2"
                  >
                    <InputIcon>
                      <Ionicons
                        name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                        size={20}
                        color="#64748b"
                      />
                    </InputIcon>
                  </Pressable>
                </Input>
              </VStack>

              {isSignUp && (
                <VStack space="md">
                  <Text size="sm" className="text-typography-700">
                    ยืนยันรหัสผ่าน
                  </Text>
                  <Input variant="outline" size="md">
                    <InputIcon>
                      <Ionicons name="lock-closed-outline" size={20} color="#64748b" />
                    </InputIcon>
                    <InputField
                      placeholder="กรุณายืนยันรหัสผ่าน"
                      value={confirmPassword}
                      onChangeText={setConfirmPassword}
                      secureTextEntry={!showConfirmPassword}
                    />
                    <Pressable
                      onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="p-2"
                    >
                      <InputIcon>
                        <Ionicons
                          name={showConfirmPassword ? 'eye-off-outline' : 'eye-outline'}
                          size={20}
                          color="#64748b"
                        />
                      </InputIcon>
                    </Pressable>
                  </Input>
                </VStack>
              )}

              <Button
                size="lg"
                variant="solid"
                action="primary"
                onPress={handleSubmit}
                className="mt-4"
              >
                <ButtonText>
                  {isSignUp ? 'สมัครสมาชิก' : 'เข้าสู่ระบบ'}
                </ButtonText>
              </Button>

              <HStack space="sm" className="justify-center items-center mt-2">
                <Text size="sm" className="text-typography-500">
                  {isSignUp ? 'มีบัญชีอยู่แล้ว?' : 'ยังไม่มีบัญชี?'}
                </Text>
                <Pressable onPress={() => setIsSignUp(!isSignUp)}>
                  <Text
                    size="sm"
                    className="text-primary-600 font-semibold"
                  >
                    {isSignUp ? 'เข้าสู่ระบบ' : 'สมัครสมาชิก'}
                  </Text>
                </Pressable>
              </HStack>
            </VStack>
          </Card>
        </VStack>
      </ScrollView>
    </SafeAreaView>
  );
}

