import type { User } from "./type"
import './Details.css'
function Details({data}:{data:User|null}) {
 

const text:string="no Adress"
if(!data){
    return
}
  return (
    <>
      <div>
       name: {data.name}
      </div>
      <div>
       age: {data.age}
      </div>
      <div>
        address:{data.address ? data.address.city : text}
      </div>
    </>
  )
}

export default Details