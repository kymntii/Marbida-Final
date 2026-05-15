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

import {
  View,
  ScrollView,
  Text,
  Image,
  Pressable,
} from 'react-native'

import AsyncStorage from '@react-native-async-storage/async-storage'

interface Product {
  id: number
  name: string
  price: number
  image: string
}

interface CartItem extends Product {
  quantity: number
}

export default function App() {
  const products: Product[] = [
    {
      id: 1,
      name: 'Honda Beat',
      price: 74000,
      image:
        'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgrbA7jRI4PiAhA7DzlSrM4MfQgfHGHOsXojZR1bB_zhYBPu0BqR-F48zvrTO0dUZJuG8yZEiiX2q1G8Y-DJHKWknFLlA38JzJml0TXtIy8dH7MvMh38SshgY2_kirO-SBbh7O5NstBaKiDhvgxlMUPPBMCuoMMN20yznYB9Mfe_O30uMaSXrLKHyULq_7z/s1024/2024_honda_beat_01.jpg',
    },
    {
      id: 2,
      name: 'Honda Click',
      price: 87000,
      image:
        'https://motortrade.com.ph/wp-content/uploads/2019/07/4.jpg',
    },
    {
      id: 3,
      name: 'Honda Navi',
      price: 59000,
      image:
        'https://th.bing.com/th/id/OIP.sEudOc6BST97MOS67cQmLwHaE7?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3',
    },
    {
      id: 4,
      name: 'Honda Giorno',
      price: 103000,
      image:
        'https://imgcdn.zigwheels.ph/large/gallery/exterior/73/3488/honda-giorno-slant-front-view-full-image-121540.jpg',
    },
  ]

  const [cart, setCart] = useState<CartItem[]>([])

  useEffect(() => {
    loadCart()
  }, [])

  useEffect(() => {
    saveCart()
  }, [cart])

  const loadCart = async () => {
    try {
      const savedCart = await AsyncStorage.getItem('cart')

      if (savedCart) {
        setCart(JSON.parse(savedCart))
      }
    } catch (error) {
      console.log('Error loading cart', error)
    }
  }

  const saveCart = async () => {
    try {
      await AsyncStorage.setItem(
        'cart',
        JSON.stringify(cart)
      )
    } catch (error) {
      console.log('Error saving cart', error)
    }
  }

  const updateCart = (
    product: Product,
    change: number
  ) => {
    setCart(previousCart => {
      const existingItem = previousCart.find(
        item => item.id === product.id
      )

      if (existingItem) {
        return previousCart
          .map(item =>
            item.id === product.id
              ? {
                  ...item,
                  quantity: item.quantity + change,
                }
              : item
          )
          .filter(item => item.quantity > 0)
      }

      return [
        ...previousCart,
        {
          ...product,
          quantity: 1,
        },
      ]
    })
  }

  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  )

  const totalPrice = cart.reduce(
    (total, item) =>
      total + item.price * item.quantity,
    0
  )

  return (
    <View className="flex-1 bg-white">

      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          padding: 16,
          paddingTop: 50,
          paddingBottom: 120,
        }}
      >

        <Text className="text-3xl font-bold text-center text-white mb-6 bg-black p-2 rounded-xl">
           <Text className="text-red-600"> Honda </Text>
           Motorcycle Shop
        </Text>

        <Text className="text-2xl font-bold mb-4">
          Products
        </Text>

        {products.map(product => (
          <View
            key={product.id}
            className="bg-gray-100 rounded-3xl p-4 mb-5"
          >

            <Image
              source={{ uri: product.image }}
              className="w-full h-56 rounded-2xl"
              resizeMode="cover"
            />

            <Text className="text-2xl font-bold mt-4">
              {product.name}
            </Text>

            <Text className="text-lg mt-1 text-red-700">
              ₱{product.price.toLocaleString()}
            </Text>

            <Pressable
              onPress={() => updateCart(product, 1)}
              className="bg-red-800 rounded-2xl p-4 mt-4"
            >
              <Text className="text-white text-center font-bold">
                Add to Cart
              </Text>
            </Pressable>

          </View>
        ))}

        <Text className="text-2xl font-bold mb-4 mt-2">
          Cart
        </Text>

        {cart.length === 0 ? (
          <View className="bg-gray-100 p-5 rounded-2xl">
            <Text className="text-center text-gray-500">
              Your cart is empty.
            </Text>
          </View>
        ) : (
          cart.map(item => (
            <View
              key={item.id}
              className="bg-gray-100 rounded-3xl p-4 mb-4"
            >

              <Text className="text-xl font-bold">
                {item.name}
              </Text>

              <Text className="mt-2">
                Quantity: {item.quantity}
              </Text>

              <Text className="mt-1">
                Subtotal: ₱
                {(
                  item.price * item.quantity
                ).toLocaleString()}
              </Text>

              <View className="flex-row mt-4">

                <Pressable
                  onPress={() =>
                    updateCart(item, -1)
                  }
                  className="flex-1 bg-black p-3 rounded-2xl mr-2"
                >
                  <Text className="text-white text-center font-bold">
                    Remove
                  </Text>
                </Pressable>

                <Pressable
                  onPress={() =>
                    updateCart(item, 1)
                  }
                  className="flex-1 bg-white border-2 border-black p-3 rounded-2xl ml-2"
                >
                  <Text className="text-black text-center font-bold">
                    Add
                  </Text>
                </Pressable>

              </View>

            </View>
          ))
        )}

        <View className="bg-gray-100 rounded-3xl p-5 mt-4">

          <Text className="text-lg font-bold">
            Total Items: {totalItems}
          </Text>

          <Text className="text-lg font-bold mt-2">
            Grand Total: ₱
            {totalPrice.toLocaleString()}
          </Text>

        </View>

      </ScrollView>

    </View>
  )
}
