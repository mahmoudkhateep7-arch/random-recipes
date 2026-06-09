"use client"

import { useEffect, useState } from "react"
import { AnimatePresence, motion } from 'motion/react'
import ImageC, { url } from './LogoC'
import { Loader } from 'lucide-react'

import Image from "next/image"
interface Obj {
  image: string, title: string, extendedIngredients: { original: string }[]
}
export default function StopWatch() {
  const [recipes, setRecipes] = useState<[] | Obj[]>([])
  const a = 2  // image
  const [err, seterr] = useState(false)

  useEffect(() => {
    const getData = async () => {
      try {
        setLoading(true)
        await new Promise((res) => {
          setTimeout(() => {
            res(1)
          }, 1000);
        })
        const res = await fetch(url);
        if (res.ok) {
          const data = await res.json()
          const recipesArray: Obj[] = (data.recipes)
          setRecipes(recipesArray)
          setLoading(false)
        }
        else {
          throw new Error('soemwent wrong')
        }
      } catch (error) {
        console.log('some went wrong')
        setLoading(false)
        seterr(true)

      }
    }
    getData()
  }, [])
  const relaodsite = () => [
    window.location.reload()

  ]

  const [loading, setLoading] = useState(false)

  return (
    <section className={`  min-h-screen px-5 py-10 ppp  `}>

      {loading == false &&

        <div className={`grid grid-rows-1 gap-5`}>
          {recipes.map((itemObject) => {
            return (
              <motion.div initial={{ x: '-100%' }} animate={{ x: 0 }}
                transition={{ duration: 1 }}
                className={`box origin-left max-[800px]:grid-cols-1 overflowd-hidden p-2 gap-3  bg-white text-black grid grid-cols-2`} key={itemObject.title}>
                <ImageC itemObject={itemObject}></ImageC>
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
                <div className={` flex flex-col justify-end items-center  `}>
                  <div className={`bg-black w-full text-center py-2  whitespace-nowrap text-white  cursor-pointer `}>View Details</div>

                </div>
              </motion.div>
            )
          })}
        </div>


      }


      {loading &&
        <div className={`grid grid-cols-1`}>
          {Array.from({ length: 10 }).map((_, idx) => {
            return (
              <div className={`flex min-h-60 justify-center items-center`} key={idx}>
                <motion.div
                  initial={{ rotate: 0 }}
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, ease: 'linear' }}
                >
                  <Loader className={`w-20 h-20`}></Loader>

                </motion.div>
              </div>
            )
          })}
        </div>
      }
      {err &&


        <div className={`h-screen flex justify-center items-center flex-col gap-4`}>
          <h4 className={`text-2xl`}>oops we could not load the recipes pls click the button to reload</h4>
          <div onClick={relaodsite} className={`text-3xl px-7 cursor-pointer py-3 bg-black text-white`}>Reload</div>

        </div>}


    </section>
  )
}