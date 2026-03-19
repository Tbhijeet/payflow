"use client"

import {motion} from "framer-motion"

export default function Dashboard(){

return(

<div className="min-h-screen bg-black text-white p-10">

<h1 className="text-4xl font-bold mb-10">
Digital Wallet
</h1>

<motion.div

whileHover={{scale:1.05}}

className="bg-gradient-to-r from-purple-600 to-blue-600 p-10 rounded-xl"

>

<h2 className="text-xl">Wallet Balance</h2>

<p className="text-3xl font-bold">₹5000</p>

</motion.div>

</div>

)

}