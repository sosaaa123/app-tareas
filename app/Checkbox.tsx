import { useState } from "react"
import { Pressable, Text } from "react-native"

const Checkbox = () => {
  const [checkbox, setCheckbox] = useState(false)
  const check = () => {
    setCheckbox(!checkbox)
    console.log(checkbox)
  }

  return (
    <Pressable
      className="w-9 h-9 flex justify-center items-center border-2 border-lavanda2 rounded-xl p1"
      onPress={() => check()}
    >
      <Text className="font-thin text-2xl text-lavanda2-800">
        {checkbox ? "✔" : ""}
      </Text>
    </Pressable>
  )
}
export default Checkbox
