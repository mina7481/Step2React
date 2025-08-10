import { useState } from "react"
import { users } from "../../components/dashboard/data"
import List from "../../components/dashboard/list"
import type { User } from "../../components/dashboard/type"
import Details from "../../components/dashboard/details"


function Dashboard() {
  
const [selectedUser,setSelectedUser]=useState<User|null>(null)
const userHandler=(data:User)=>{
 setSelectedUser(data)
}
  return (
    <>
     <div>
       <List  compName="listCarbaran" data={users} userClick={userHandler} />
       <Details data={selectedUser} />
     </div>
    </>
  )
}

export default Dashboard