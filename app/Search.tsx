import {
  View,
  Text,
  TextInput,
  FlatList,
  Pressable,
} from 'react-native'
import { useState, useEffect } from 'react'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { FontAwesome6 } from '@expo/vector-icons'
import { useRouter } from 'expo-router'

export default function Search() {
  const router = useRouter()
  const [keyword, setKeyword] = useState('')
  const [history, setHistory] = useState<string[]>([])

  useEffect(() => {
    loadHistory()
  }, [])

  const loadHistory = async () => {
    const data = await AsyncStorage.getItem('searchHistory')
    if (data) setHistory(JSON.parse(data))
  }

  const saveSearch = async () => {
    if (!keyword.trim()) return

    const data = await AsyncStorage.getItem('searchHistory')
    const oldHistory: string[] = data ? JSON.parse(data) : []

    const newHistory = [
      keyword,
      ...oldHistory.filter(item => item !== keyword),
    ]

    await AsyncStorage.setItem(
      'searchHistory',
      JSON.stringify(newHistory)
    )

    setHistory(newHistory)
    setKeyword('')
  }

  const deleteHistory = async (index: number) => {
    const newHistory = history.filter((_, i) => i !== index)
    setHistory(newHistory)
    await AsyncStorage.setItem(
      'searchHistory',
      JSON.stringify(newHistory)
    )
  }

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: '#0f0f0f',
        paddingTop: 10,
        paddingHorizontal: 12,
      }}
    >
      {/* 🔍 SEARCH BAR */}
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          marginBottom: 10,
          marginTop: 20
        }}
      >
        {/* Back */}
        <Pressable
          onPress={() => router.back()}
          style={{ paddingHorizontal: 6 }}
        >
          <FontAwesome6
            name="arrow-left"
            size={18}
            color="white"
          />
        </Pressable>

        {/* Input */}
        <View
          style={{
            flex: 1,
            backgroundColor: '#222',
            borderRadius: 20,
            height: 38,
            paddingHorizontal: 12,
            justifyContent: 'center',
          }}
        >
          <TextInput
            placeholder="ค้นหาใน YouTube"
            placeholderTextColor="#888"
            value={keyword}
            onChangeText={setKeyword}
            returnKeyType="search"
            onSubmitEditing={saveSearch}
            style={{
              color: 'white',
              fontSize: 14,
              paddingVertical: 0,
            }}
          />
        </View>

        {/* Search button */}
        <Pressable
          onPress={saveSearch}
          style={{ paddingHorizontal: 10 }}
        >
          <FontAwesome6
            name="magnifying-glass"
            size={18}
            color="white"
          />
        </Pressable>
      </View>

      {/* 🕒 HISTORY */}
      <FlatList
        data={history}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item, index }) => (
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              paddingVertical: 12,
            }}
          >
            <FontAwesome6
              name="clock"
              size={16}
              color="#aaa"
              style={{ marginRight: 12 }}
            />

            <Text
              style={{
                color: 'white',
                flex: 1,
                fontSize: 15,
              }}
            >
              {item}
            </Text>

            <Pressable onPress={() => deleteHistory(index)}>
              <FontAwesome6
                name="xmark"
                size={18}
                color="#aaa"
              />
            </Pressable>
          </View>
        )}
      />
    </View>
  )
}

