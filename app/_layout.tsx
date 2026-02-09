import { Tabs } from 'expo-router'
import { View, Text, Pressable } from 'react-native'
import { FontAwesome6 } from '@expo/vector-icons'
import { useRouter } from 'expo-router'

export default function Layout() {
  const router = useRouter()

  return (
    <Tabs
      screenOptions={{
        headerStyle: { backgroundColor: '#0f0f0f' },
        headerTintColor: 'white',
        tabBarStyle: { backgroundColor: '#0f0f0f' },
        tabBarActiveTintColor: 'white',
        tabBarInactiveTintColor: 'gray',
      }}
    >
      {/* HOME */}
      <Tabs.Screen
        name="Home"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, size }) => (
            <FontAwesome6 name="house" size={size} color={color} />
          ),
          headerTitle: () => (
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <FontAwesome6
                name="youtube"
                size={26}
                color="red"
                style={{ marginRight: 6 }}
              />
              <Text
                style={{
                  color: 'white',
                  fontSize: 20,
                  fontWeight: 'bold',
                }}
              >
                YouTube
              </Text>
            </View>
          ),
          headerRight: () => (
            <View
              style={{
                flexDirection: 'row',
                gap: 18,
                marginRight: 15,
              }}
            >
              <FontAwesome6 name="tv" size={20} color="white" />
              <FontAwesome6 name="bell" size={20} color="white" />
              <Pressable onPress={() => router.push('/Search')}>
                <FontAwesome6
                  name="magnifying-glass"
                  size={20}
                  color="white"
                />
              </Pressable>
            </View>
          ),
        }}
      />

      {/* SEARCH (ไม่โชว์ใน tab) */}
      <Tabs.Screen
        name="Search"
        options={{
          href: null,
          headerShown: false, // 👈 สำคัญ
        }}
      />

      {/* HISTORY */}
      <Tabs.Screen
        name="History"
        options={{
          title: 'History',
          tabBarIcon: ({ color, size }) => (
            <FontAwesome6
              name="clock-rotate-left"
              size={size}
              color={color}
            />
          ),
        }}
      />
    </Tabs>
  )
}

