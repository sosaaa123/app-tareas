import "../global.css"
import { Pressable, Text, TextInput, View, FlatList } from "react-native"
import React, { useState, useEffect } from "react"
import Checkbox from "./Checkbox"

export default function App() {
  const [tarea, setTarea] = useState("")
  const [tareas, setTareas] = useState([""])

  const [checkbox, setCheckbox] = useState(false)
  const [cumplidas, setCumplidas] = useState(0)
  const [sCumplir, setScumplir] = useState(0)

  const handle = () => {
    if (tarea !== "") {
      setTareas((prevTareas) =>
        prevTareas[0] === "" ? [tarea] : [...prevTareas, tarea]
      )
      setTarea("")
    }
  }

  const handleb = (index: number) => {
    setTareas((prevTareas) => prevTareas.filter((tarea, i) => i !== index))
  }

  return (
    <View className="flex-1 bg-lavanda2 flex flex-col justify-ccenter items-center p-5 gap-4">
      <Text className="text-white text-4xl p-9 m-1 font-medium">
        App de tareas
      </Text>

      <View className="m-3 w-full flex flex-col gap-2 p2">
        <TextInput
          className="w-full bg-lavanda p-5 rounded-xl "
          placeholder="Ingrese una tarea"
          onChangeText={(tarea) => setTarea(tarea)}
          value={tarea}
        />

        <Pressable
          onPress={handle}
          className="w-full bg-lavanda p-5 rounded-xl flex justify-center items-center "
        >
          <Text className="text-center text-gray-500">Agregar</Text>
        </Pressable>
      </View>

      <View className="flex flex-row justify-center items-center gap-6 ">
        <View className="bg-lavanda p-4 py-6 flex-1 flex flex-col justify-center items-center rounded-xl shadow-xl">
          <Text className="text-2xl font-bold">{tareas.length}</Text>
          <Text>Tareas</Text>
        </View>
        <View className="bg-lavanda p-4 py-6 flex-1 flex flex-col justify-center items-center rounded-xl">
          <Text className="text-2xl font-bold">{tareas.length}</Text>
          <Text>Pendientes </Text>
        </View>
        <View className="bg-lavanda p-4 py-6 flex-1 flex flex-col justify-center items-center rounded-xl">
          <Text className="text-2xl font-bold ">{0}</Text>
          <Text>Cumplidas </Text>
        </View>
      </View>

      <View className="bg-lavanda w-full max-w-md h-80 rounded-xl py-4 px-1 flex flex-col justify-center items-center">
        {tareas[0] === "" ? (
          <View className="flex justify-center items-center flex-1">
            <Text className="text-center text-xl font-normal text-gray-400">
              No hay tareas para hoy
            </Text>
          </View>
        ) : (
          <FlatList
            data={tareas.reverse()}
            renderItem={({ item, index }) => (
              <View className="bg-lavanda py-3 px-1 flex flex-row justify-between items-center gap-6">
                <Text className="m-2 w-40 text-start">{item}</Text>

                <View className="flex flex-row gap-3 justify-center items-center">
                  <Checkbox />

                  <Pressable
                    className="w-9 h-9 flex justify-center items-center bg-lavanda2 rounded-xl border-2 border-lavanda2 "
                    onPress={() => handleb(index)}
                  >
                    <Text className="font-thin text-2xl text-white">x</Text>
                  </Pressable>
                </View>
              </View>
            )}
          />
        )}
      </View>
    </View>
  )
}
