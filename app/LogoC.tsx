import Image from "next/image"
import { useState } from "react"
import { Loader2Icon, } from 'lucide-react'


export const url = `https://api.spoonacular.com/recipes/random?number=10&apiKey=a0a160f2524b4896ba0055a0c5571147`

export default function ImageC({ itemObject }: { itemObject: { title: string, image: string } }) {
  const [oading, setLoading] = useState(true)
  const [err, seter] = useState(false)
  const [retry, setRetry] = useState('')
  const handleretry = () => {
    setLoading(true)
    seter(false)
    setRetry(`?retry=${Date.now()}`)

  }
  return (
    <div className={`relative`}>
      <Image
        onLoad={() => { setLoading(false) }}
        onError={() => { seter(true) }}

        className={`w-60  h-full  rounded-2xl object-cover`}
        alt={itemObject.title} src={`${itemObject.image}${retry}`}
        width={400} height={400}></Image>
      {oading && err == false &&
        <div className={`absolute inset-0 flex justify-center items-center`}>


          <Loader2Icon className={`w-20 animate-spin h-20`}></Loader2Icon>


        </div>
      }
      {err == true &&
        <div className={`absolute bg-white inset-0 flex-col gap-5 flex justify-center items-center`}>
          <span>couldnt load the image</span>
          <div onClick={handleretry} className={`text-2xl bg-black text-white px-10 py-3`}>Retry</div>


        </div>
      }

    </div>
  )
}