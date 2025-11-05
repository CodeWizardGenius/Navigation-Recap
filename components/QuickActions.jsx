import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const actions = [
  { icon: 'send', label: 'Send' },
  { icon: 'albums', label: 'Browse' },
  { icon: 'document-text', label: 'Reports' },
];

export default function QuickActions() {
  return (
    <View className="mt-6 flex-row justify-between mb-12">
      {actions.map((item, index) => (
        <TouchableOpacity
          key={index}
          className="items-center bg-white p-4 rounded-2xl w-24 shadow-sm"
          onPress={() => {}}
        >
          <Ionicons name={item.icon} size={24} color="#5B2BE0" />
          <Text className="mt-2 text-sm font-medium">{item.label}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}
