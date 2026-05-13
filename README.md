# Welcome to your Expo app 👋

This is an [Expo](https://expo.dev) project created with [`create-expo-app`](https://www.npmjs.com/package/create-expo-app).

## Get started

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
   npx expo start
   ```

In the output, you'll find options to open the app in a

- [development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go), a limited sandbox for trying out app development with Expo

You can start developing by editing the files inside the **app** directory. This project uses [file-based routing](https://docs.expo.dev/router/introduction).

## Get a fresh project

When you're ready, run:

```bash
npm run reset-project
```

This command will move the starter code to the **app-example** directory and create a blank **app** directory where you can start developing.

## Learn more

To learn more about developing your project with Expo, look at the following resources:

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals, or go into advanced topics with our [guides](https://docs.expo.dev/guides).
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Follow a step-by-step tutorial where you'll create a project that runs on Android, iOS, and the web.

## Join the community

Join our community of developers creating universal apps.

- [Expo on GitHub](https://github.com/expo/expo): View our open source platform and contribute.
- [Discord community](https://chat.expo.dev): Chat with Expo users and ask questions.






ddadsadasdasdasd

import { useEffect, useState } from 'react'
import { View, Text, Image, Pressable } from 'react-native'
import AsyncStorage from '@react-native-async-storage/async-storage'

interface Product {
  id: number
  name: string
  price: number
  image: any
}

interface CartItem extends Product {
  quantity: number
}

export default function App() {
  const products: Product[] = [
    { id: 1, name: 'beat', price: 74000, image: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgrbA7jRI4PiAhA7DzlSrM4MfQgfHGHOsXojZR1bB_zhYBPu0BqR-F48zvrTO0dUZJuG8yZEiiX2q1G8Y-DJHKWknFLlA38JzJml0TXtIy8dH7MvMh38SshgY2_kirO-SBbh7O5NstBaKiDhvgxlMUPPBMCuoMMN20yznYB9Mfe_O30uMaSXrLKHyULq_7z/s1024/2024_honda_beat_01.jpg' },
    { id: 2, name: 'click', price: 87000, image: 'https://motortrade.com.ph/wp-content/uploads/2019/07/4.jpg' },
    { id: 3, name: 'navi', price: 59000, image: 'https://th.bing.com/th/id/OIP.sEudOc6BST97MOS67cQmLwHaE7?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3' },
    { id: 4, name: 'giorno', price: 103000, image: 'https://imgcdn.zigwheels.ph/large/gallery/exterior/73/3488/honda-giorno-slant-front-view-full-image-121540.jpg' },
  ]

  const [cart, setCart] = useState<CartItem[]>([])

  useEffect(() => {
    const loadCart = async () => {
      try {
        const saved = await AsyncStorage.getItem('cart')
        if (saved) setCart(JSON.parse(saved))
      } catch (e) {
        console.log('Error loading cart', e)
      }
    }
    loadCart()
  }, [])

  useEffect(() => {
    const saveCart = async () => {
      try {
        await AsyncStorage.setItem('cart', JSON.stringify(cart))
      } catch (e) {
        console.log('Error saving cart', e)
      }
    }
    saveCart()
  }, [cart])

  const updateCart = (product: Product, change: number) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === product.id)
      if (existing) {
        return prev
          .map(i =>
            i.id === product.id ? { ...i, quantity: i.quantity + change } : i
          )
          .filter(i => i.quantity > 0)
      }
      return [...prev, { ...product, quantity: 1 }]
    })
  }

  const totalItems = cart.reduce((sum, i) => sum + i.quantity, 0)
  const totalPrice = cart.reduce((sum, i) => sum + i.price * i.quantity, 0)

  return (
    <View className="flex-1 bg-white px-4 pt-12">
      <Text className="text-3xl font-bold text-center mb-5">Simple Shop</Text>

      <Text className="text-2xl font-bold mb-3">Products</Text>
      {products.map(p => (
        <View key={p.id} className="bg-gray-100 p-4 rounded-2xl mb-4">
          <Image source={{uri: p.image}} className="w-full h-40 rounded-xl" resizeMode="cover" />
          <Text className="text-xl font-bold mt-2">{p.name}</Text>
          <Text className="text-lg mt-1">₱{p.price}</Text>
          <Pressable 
            onPress={() => updateCart(p, +1)}
            className="bg-blue-500 p-3 rounded-xl mt-3"
          >
            <Text className="text-white text-center font-bold">Add to Cart</Text>
          </Pressable>
        </View>
      ))}

      <Text className="text-2xl font-bold mt-2 mb-3">Cart</Text>
      {cart.length === 0 ? (
        <Text>Your cart is empty.</Text>
      ) : (
        cart.map(item => (
          <View key={item.id} className="bg-gray-100 p-4 rounded-2xl mb-3">
            <Text className="text-lg font-bold">{item.name}</Text>
            <Text className="mt-1">Quantity: {item.quantity}</Text>
            <Text className="mt-1">Subtotal: ₱{item.price * item.quantity}</Text>

            <View className="flex-row justify-between mt-3">
              <Pressable
                onPress={() => updateCart(item, -1)}
                className="bg-red-500 p-2 rounded-xl flex-1 mr-2"
              >
                <Text className="text-white text-center">- Remove</Text>
              </Pressable>
              <Pressable
                onPress={() => updateCart(item, +1)}
                className="bg-green-500 p-2 rounded-xl flex-1 ml-2"
              >
                <Text className="text-white text-center">+ Add</Text>
              </Pressable>
            </View>
          </View>
        ))
      )}

      <View className="bg-blue-100 p-4 rounded-2xl mt-2">
        <Text className="text-lg font-bold">Total Items: {totalItems}</Text>
        <Text className="text-lg font-bold mt-1">Grand Total: ₱{totalPrice}</Text>
      </View>
    </View>
  )
}
