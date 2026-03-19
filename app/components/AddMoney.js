import { API } from "../lib/api"

export default function AddMoney(){

const pay = async()=>{

const {data} = await API.post("/payment/order",{
amount:500
})

const options = {

key:"RAZORPAY_KEY",

amount:data.amount,

currency:"INR",

name:"UPI Wallet",

order_id:data.id,

handler:function(response){

alert("Payment Successful")

}

}

const rzp = new window.Razorpay(options)

rzp.open()

}

return(

<button

onClick={pay}

className="bg-green-500 p-3 rounded-lg"

>

Add Money

</button>

)

}