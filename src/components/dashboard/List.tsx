import type { User } from "./type"

function List({data,compName,userClick}:{data:User[],compName:string,userClick:(data:User)=>void}) {
 

  return (
    <>
     <div>
       {compName}

     </div>
      <ul>
        {data.map((item,index) => (
          <li onClick={()=>userClick(item)}>
            {index+1}
            {item.name}
          </li>
        ))}
      </ul>
    </>
  )
}

export default List