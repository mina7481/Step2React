import { useState } from "react"
import { users } from "../../components/dashboard/data"
import List from "../../components/dashboard/list"
import type { User } from "../../components/dashboard/type"
import Details from "../../components/dashboard/details"
import Menu from "../../components/dashboard/Menu"
import LoginForm from "../../components/dashboard/LoginForm"



function Dashboard() {
  
const [selectedUser,setSelectedUser]=useState<User|null>(null)
const userHandler=(data:User)=>{
 setSelectedUser(data)
}

  return (
   <>
     <div> 
       <Menu/>
       {/* <List  compName="listCarbaran" data={users} userClick={userHandler} />
       <Details data={selectedUser} /> */}
       <LoginForm />
      
    
      
     </div>
    </>
  )
}

export default Dashboard