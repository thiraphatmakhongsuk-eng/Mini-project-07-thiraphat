import { View, Text, FlatList, Image, Pressable } from 'react-native'
import { useEffect, useState } from 'react'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { FontAwesome6 } from '@expo/vector-icons'
import { useFocusEffect } from 'expo-router'
import { useCallback } from 'react'

type Video = {
  id: string
  title: string
  thumbnail: string
  channel: string
  views: string
  uploadedAt: string
}

export default function History() {
  const [history, setHistory] = useState<Video[]>([])

  const loadHistory = async () => {
    const data = await AsyncStorage.getItem('history')
    if (data) {
      setHistory(JSON.parse(data))
    } else {
      setHistory([])
    }
  }

  // ⭐ โหลดทุกครั้งที่หน้า History ถูกเปิด
  useFocusEffect(
    useCallback(() => {
      loadHistory()
    }, [])
  )

  const deleteHistory = async (id: string) => {
    const newHistory = history.filter(item => item.id !== id)
    setHistory(newHistory)
    await AsyncStorage.setItem(
      'history',
      JSON.stringify(newHistory)
    )
  }

  return (
    <View style={{ flex: 1, backgroundColor: '#0f0f0f' }}>
      <FlatList
        data={history}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 12 }}
        ListEmptyComponent={
          <Text style={{ color: '#aaa', textAlign: 'center', marginTop: 40 }}>
            ยังไม่มีประวัติการดู
          </Text>
        }
        renderItem={({ item }) => (
          <View style={{ flexDirection: 'row', marginBottom: 16 }}>
            <Image
              source={{ uri: item.thumbnail }}
              style={{
                width: 140,
                height: 80,
                borderRadius: 6,
                marginRight: 10,
              }}
            />

            <View style={{ flex: 1 }}>
              <Text style={{ color: 'white' }} numberOfLines={2}>
                {item.title}
              </Text>

              <Text style={{ color: '#aaa', marginTop: 4 }}>
                {item.channel} • {item.views}
              </Text>

              <Text style={{ color: '#666', fontSize: 12 }}>
                Upload {(item.uploadedAt).toLocaleString()}
              </Text>


              <Pressable onPress={() => deleteHistory(item.id)}>
                <Text style={{ color: '#ff4d4d', marginTop: 6 }}>
                </Text>
              </Pressable>
            </View>

            <Pressable onPress={() => deleteHistory(item.id)}>
              <FontAwesome6 name="xmark" size={18} color="#aaa" />
            </Pressable>
          </View>
        )}
      />
    </View>
  )
}
