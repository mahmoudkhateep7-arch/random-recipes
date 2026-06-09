import Image from "next/image"
import { useState } from "react"
import { Loader2Icon, } from 'lucide-react'


export const url = `https://api.spoonacular.com/recipes/random?number=10&apiKey=a0a160f2524b4896ba0055a0c5571147`

export default function ImageC({ itemObject }: { itemObject: { title: string, image: string } }) {
  const [oading, setLoading] = useState(true)
  const [err, seter] = useState(false)


  return (
    <div className={`relative`}>
      <Image
        onLoad={() => { setLoading(false) }}
        onError={() => { seter(true) }}

        className={`w-60  h-full  rounded-2xl object-cover`}
        alt={itemObject.title} src={itemObject.image}
        width={400} height={400}></Image>
      {oading && err == false &&
        <div className={`absolute inset-0 flex justify-center items-center`}>


          <Loader2Icon className={`w-20 animate-spin h-20`}></Loader2Icon>


        </div>
      }
      {err == true &&
        <div className={`absolute bg-white inset-0 flex justify-center items-center`}>
          <span>couldnt load the image</span>

        </div>
      }

    </div>
  )
}