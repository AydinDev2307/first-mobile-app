import {
  View,
  Text,
  ScrollView,
  Image,
  RefreshControl,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useCallback, useState } from 'react';

import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import Feather from '@expo/vector-icons/Feather';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import Ionicons from '@expo/vector-icons/Ionicons';

export default function Home() {
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 2000);
  }, []);
  const activeColor = '#2ECC71';
  const inactiveColor = '#8E8E93';

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#0B0B0B' }}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        contentContainerStyle={{ padding: 16 }}>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 24,
          }}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <View
              style={{
                width: 56,
                height: 56,
                borderRadius: 28,
                borderWidth: 3,
                borderColor: '#2F6BFF',
                alignItems: 'center',
                justifyContent: 'center',
                marginRight: 12,
              }}>
              <MaterialIcons name="emoji-emotions" size={34} color="#FFD600" />
            </View>

            <View>
              <Text style={{ color: '#fff', fontSize: 16, fontWeight: '600' }}>
                Jamshid
              </Text>
              <Text style={{ color: '#A1A1A1' }}>90 123-45-67</Text>
            </View>
          </View>

          <View style={{ flexDirection: 'row' }}>
            <Feather
              name="settings"
              size={22}
              color="white"
              style={{ marginRight: 18 }}
            />
            <FontAwesome6
              name="headphones-simple"
              size={22}
              color="white"
              style={{ marginRight: 18 }}
            />
            <Ionicons name="notifications-outline" size={24} color="white" />
          </View>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={{ marginBottom: 28 }}>
          {[1, 2, 3, 4, 5, 6].map((_, i) => (
            <Image
              key={i}
              source={require('../assets/images/favicon.png')}
              style={{
                width: 110,
                height: 130,
                borderRadius: 34,
                borderWidth: 3,
                borderColor: '#2F6BFF',
                marginRight: 12,
              }}
            />
          ))}
        </ScrollView>

        <View style={{ flexDirection: 'row', gap: 12, marginBottom: 24 }}>
          <View
            style={{
              backgroundColor: '#1C1C1E',
              borderRadius: 24,
              padding: 16,
              width: 150,
            }}>
            <Text style={{ color: '#A1A1A1', marginBottom: 8 }}>Balans</Text>
            <Text style={{ color: '#fff', fontSize: 36, fontWeight: '700' }}>
              9
            </Text>
            <Text style={{ color: '#A1A1A1' }}>so‘m</Text>

            <TouchableOpacity
              style={{
                marginTop: 12,
                backgroundColor: '#4d4d4e',
                paddingVertical: 10,
                borderRadius: 16,
                alignItems: 'center',
              }}>
              <Text style={{ color: '#fff', fontWeight: '600' }}>
                To‘ldirish
              </Text>
            </TouchableOpacity>
          </View>

          <View
            style={{
              flex: 1,
              backgroundColor: '#1C1C1E',
              borderRadius: 24,
              padding: 16,
            }}>
            <Text style={{ color: '#A1A1A1' }}>Tarif</Text>
            <Text
              style={{
                color: '#fff',
                fontSize: 24,
                fontWeight: '600',
                marginVertical: 6,
              }}>
              MULTI PRO
            </Text>
            <Text style={{ color: '#A1A1A1', fontSize: 16 }}>
              Keyingi to‘lov
            </Text>
            <Text style={{ color: '#fff', marginTop: 4, fontSize: 22 }}>
              17-yanvar
            </Text>
            <Text style={{ color: '#fff', marginTop: 4, fontSize: 24 }}>
              84 900 so‘m
            </Text>
          </View>
        </View>

        <View
          style={{
            backgroundColor: '#1C1C1E',
            borderRadius: 24,
            padding: 16,
          }}>
          <View
            style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <View>
              <Text style={{ color: '#fff', fontSize: 18, fontWeight: '600' }}>
                88.6 GB
              </Text>
              <Text style={{ color: '#A1A1A1' }}>YouTube</Text>
            </View>

            <View>
              <Text style={{ color: '#fff', fontSize: 18, fontWeight: '600' }}>
                70.8 GB
              </Text>
              <Text style={{ color: '#A1A1A1' }}>Tarif bo‘yicha</Text>
            </View>

            <View>
              <Text style={{ color: '#fff', fontSize: 18, fontWeight: '600' }}>
                ∞
              </Text>
              <Text style={{ color: '#A1A1A1' }}>Daqiqalar</Text>
            </View>
          </View>

          <TouchableOpacity style={{ marginTop: 14 }}>
            <Text
              style={{ color: '#8a8a8b', textAlign: 'center', fontSize: 20 }}>
              Barcha qoldiqlarni ko‘rish →
            </Text>
          </TouchableOpacity>
        </View>

        <View
          style={{
            height: 60,
            backgroundColor: '#31fc09',
            marginTop: 40,
            borderRadius: 30,
            alignItems: 'center',
            justifyContent: 'center',
          }}>
          <Text style={{ color: 'white', fontSize: 20, fontWeight: '600' }}>
            Cheksiz internet 5 000 {"so'mga"}
          </Text>
        </View>
        <View
          style={{
            height: 80,
            flexDirection: 'row',
            backgroundColor: '#1C1C1E',
            borderTopLeftRadius: 24,
            borderTopRightRadius: 24,
            paddingHorizontal: 12,
            paddingTop: 10,
            marginTop: 110,
          }}>
          <TouchableOpacity style={{ flex: 1, alignItems: 'center' }}>
            <Ionicons name="home-outline" size={26} color={activeColor} />
            <Text style={{ color: activeColor, fontSize: 12, marginTop: 4 }}>
              Bosh sahifa
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={{ flex: 1, alignItems: 'center' }}>
            <MaterialIcons name="calculate" size={26} color={inactiveColor} />
            <Text style={{ color: inactiveColor, fontSize: 12, marginTop: 4 }}>
              Xarajatlar
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={{ flex: 1, alignItems: 'center' }}>
            <Ionicons name="pricetag-outline" size={26} color={inactiveColor} />
            <Text style={{ color: inactiveColor, fontSize: 12, marginTop: 4 }}>
              Tariflar
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={{ flex: 1, alignItems: 'center' }}>
            <Ionicons name="apps-outline" size={26} color={inactiveColor} />
            <Text style={{ color: inactiveColor, fontSize: 12, marginTop: 4 }}>
              Servislar
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={{ flex: 1, alignItems: 'center' }}>
            <Ionicons name="wallet-outline" size={26} color={inactiveColor} />
            <Text style={{ color: inactiveColor, fontSize: 12, marginTop: 4 }}>
              Hamkor pay
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
