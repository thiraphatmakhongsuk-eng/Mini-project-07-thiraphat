import { View, FlatList, Image, Text, Pressable} from 'react-native'
import { useState } from 'react'
import AsyncStorage from '@react-native-async-storage/async-storage'


export default function Home() {
  const [refreshing, setRefreshing] = useState(false)

  const onRefresh = () => {
    setRefreshing(true)
    setTimeout(() => {
      setRefreshing(false)
    }, 1000)
  }

 const [videos] = useState([
  {
    id: '1',
    title: 'React Native Tutorial',
    channel: 'Code Channel',
    thumbnail: 'https://picsum.photos/500/300',
    channelLogo: 'https://picsum.photos/50/50',
    duration: '12:34',
    views: '1.2M views',
    uploadedAt: '2 days ago',
  },
  {
    id: '2',
    title: 'Expo Tabs Explained',
    channel: 'Mobile Dev',
    thumbnail: 'https://picsum.photos/501/300',
    channelLogo: 'https://picsum.photos/51/51',
    duration: '8:20',
    views: '540K views',
    uploadedAt: '1 week ago',
  },
  {
    id: '3',
    title: 'UI Design Tips',
    channel: 'Design Hub',
    thumbnail: 'https://picsum.photos/502/300',
    channelLogo: 'https://picsum.photos/52/52',
    duration: '5:10',
    views: '89K views',
    uploadedAt: '3 days ago',
  },
])


  return (
    <View style={{ flex: 1, backgroundColor: '#0f0f0f' }}>
      <FlatList
        data={videos}
        keyExtractor={(item) => item.id}
        refreshing={refreshing}
        onRefresh={onRefresh}
        renderItem={({ item }) => (
          <View style={{ marginBottom: 20 }}>
            {/* Thumbnail */}
            <View>
              <Pressable onPress={() => saveToHistory(item)}>
              <Image
              source={{ uri: item.thumbnail }}
              style={{ width: '100%', height: 220 }}
              />
            </Pressable>


              {/* Duration */}
              <View
                style={{
                  position: 'absolute',
                  right: 8,
                  bottom: 8,
                  backgroundColor: 'rgba(0,0,0,0.8)',
                  paddingHorizontal: 6,
                  paddingVertical: 2,
                  borderRadius: 4,
                }}
              >
                <Text style={{ color: 'white', fontSize: 12 }}>
                  {item.duration}
                </Text>
              </View>
            </View>

            {/* Video info */}
            <View style={{ flexDirection: 'row', padding: 10 }}>
              <Image
                source={{ uri: item.channelLogo }}
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 20,
                  marginRight: 10,
                }}
              />

              <View style={{ flex: 1 }}>
                <Text
                  style={{ color: 'white', fontSize: 17, fontWeight: '500' }}
                  numberOfLines={2}
                >
                  {item.title}
                </Text>
                <Text style={{ color: '#aaa', marginTop: 4 }}>
                  {item.channel} • {item.views} • {item.uploadedAt}
                </Text>
              </View>
            </View>
          </View>
        )}
      />
    </View>
  )
}

const saveToHistory = async (video: any) => {
  const data = await AsyncStorage.getItem('history')
  const oldHistory = data ? JSON.parse(data) : []

  // กันซ้ำ: ถ้าเคยดูแล้ว ให้ดันขึ้นบน
  const newHistory = [
    video,
    ...oldHistory.filter((v: any) => v.id !== video.id),
  ]

  await AsyncStorage.setItem(
    'history',
    JSON.stringify(newHistory)
  )
}









