import { FlatList, Text, ImageBackground } from 'react-native';

const cards = [
  { id: '1', number: '**** 1234', holder: 'John Green', expire: '06/27' },
  { id: '2', number: '**** 9876', holder: 'John Green', expire: '09/28' },
];

export default function CardSlider() {
  return (
    <FlatList
      data={cards}
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ paddingRight: 20 }}
      className="mt-2"
      renderItem={({ item }) => (
        <ImageBackground
          source={require('../assets/cardbg.png')}
          imageStyle={{ borderRadius: 20 }}
          className="w-72 h-44 mr-4 rounded-2xl overflow-hidden p-4 justify-end"
        >
          <Text className="text-white text-lg font-semibold">{item.number}</Text>
          <Text className="text-white text-sm">{item.holder}</Text>
          <Text className="text-white text-sm">{item.expire}</Text>
        </ImageBackground>
      )}
      keyExtractor={(item) => item.id}
    />
  );
}
