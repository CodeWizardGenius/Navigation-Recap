import { View, Text } from 'react-native';

export default function AccountBalance() {
  return (
    <View className="mt-6 bg-white p-4 rounded-2xl shadow-sm">
      <Text className="text-xs text-gray-500">USD Account</Text>
      <Text className="text-xl font-semibold mt-1">$15,402.01</Text>
      <Text className="text-gray-600 mt-1 text-xs">IBAN •••• 1010</Text>
    </View>
  );
}
