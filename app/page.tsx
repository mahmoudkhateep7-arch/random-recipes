"use client"

import { useEffect, useState } from "react"
import { AnimatePresence, motion } from 'motion/react'
import { url } from './LogoC'
import Image from "next/image"
interface Obj {
  image: string, title: string, extendedIngredients: { original: string }[]
}
export default function StopWatch() {
  const [recipes, setRecipes] = useState<[] | Obj[]>([])
  const a = 2  // image

  useEffect(() => {
    const getData = async () => {
      const res = await fetch(url);
      if (res.ok) {
        const data = await res.json()
        const recipesArray: Obj[] = (data.recipes)
        setRecipes(recipesArray)
      }
      else {
        throw new Error('soemwent wrong')
      }
    }
    getData()
  }, [])

  return (
    <section className={`  min-h-screen px-5 py-10 ppp  `}>
      <div className={`grid grid-rows-1 gap-5`}>
        {recipes.map((itemObject) => {
          return (
            <div className={`box max-[800px]:grid-cols-1 overflowd-hidden p-2 gap-3  bg-white text-black grid grid-cols-2`} key={itemObject.title}>
              <Image
                className={`w-60  h-full rounded-2xl object-cover`}
                alt={itemObject.title} src={itemObject.image}
                width={400} height={400}></Image>
              <div className={` flex overflow-hidden wrap-break-word flex-col justify-center  `}>
                <h2 className={`text-2xl max-[800px]:text-xl`}>
                  {itemObject.title}
                </h2>
              </div>
              <div className={`  flex max-[800px]:text-sm flex-col justify-center`}>
                <div className={`   line-clamp-4 `}>

                  {itemObject.extendedIngredients.map((strObj, idx) => {

                    return (
                      strObj.original
                    )
                  }).join(',  ')}
                </div>
              </div>
              <div className={` flex flex-col justify-center items-center  `}>
                <div className={`bg-black w-full text-center py-2  whitespace-nowrap text-white  cursor-pointer `}>View Details</div>

              </div>
            </div>
          )
        })}
      </div>



    </section>
  )
}