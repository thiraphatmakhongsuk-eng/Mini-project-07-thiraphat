import { View, Text, Image } from 'react-native'

type Props = {
  title: string
  imageUrl: string
}

export default function VideoCard({ title, imageUrl }: Props) {
  return (
    <View style={{ margin: 10 }}>
      <Image
        source={{ uri: imageUrl }}
        style={{ height: 180, borderRadius: 10 }}
      />
      <Text style={{ color: 'white', marginTop: 5 }}>
        {title}
      </Text>
    </View>
  )
}
