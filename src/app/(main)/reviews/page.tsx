import React from 'react'
import Review from '@/components/review'
import api from '@/lib/api'
import type { Revoiew } from '../../../../type/review'

async function page() {
  const Getreview = async ():Promise<Revoiew[]> => {
    const res = await fetch(`${process.env.JSON_SERVER_URL}/review` , {
      next: {
        revalidate: 60
      }
    })
    return res.json()
  }
  const review = await Getreview()
  return (
    <>
   
   <Review review={review}/>
 
    </>
  )
}

export default page