import { ScrollView } from 'react-native';
import CardSlider from '../components/CardSlider';
import AccountBalance from '../components/AccountBalance';
import QuickActions from '../components/QuickActions';
import '../global.css';

export default function Home() {
  return (
    <ScrollView className="flex-1 bg-[#F5F7FA] px-5 pt-12">
      <CardSlider />
      <AccountBalance />
      <QuickActions />
    </ScrollView>
  );
}
