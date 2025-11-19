import React from 'react'
import {ArrowRight} from 'lucide-react'

export const UserCard = ({user,index}) => { 
console.log("User: ",index);

  return (
<>

  <div key={index}   style={{backgroundImage:`url(${user.img})`}}   className="lg:min-w-[calc((100%-2rem)/3)] md:min-w-[calc((100%-1rem)/2)]  min-w-full bg-cover bg-no-repeat bg-center rounded-xl p-5 flex flex-col justify-between h-[500px]  snap-center" >

         <h2 className='bg-white text-md font-bold w-10 h-10 rounded-full flex items-center justify-center'>{index+1}</h2>
<p className='text-white mt-70 '>Prime customer,that have access to bank credit and are ssatisfied with the current product</p>
 
 
 <div className='flex justify-center items-center '> 
   
  <button style={{backgroundColor:user.color}} className=' rounded-xl px-4 py-1 h-10 m-2 flex justify-center items-center  '>{user.tag} </button> 
    
    <div  style={{backgroundColor:user.color}} className='   h-10 w-10 m-2 rounded-full flex justify-center items-center  '>    <ArrowRight size={20} />
 </div>
  
    </div>



      </div>





</>


)
}
