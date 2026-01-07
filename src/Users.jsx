import { useEffect, useState } from "react"
import User from "./User";

export default function Users(){
    const[users, setUsers]=useState([]);
    useEffect(()=>{
        fetch('https://jsonplaceholder.typicode.com/users')
        .then(res=>res.json())
        .then(data=>setUsers(data))
        },[])
    return(
        <>
        <h1>users: {users.length}</h1>
        {
            users.map(user =><User key={user.id} user={user}></User>)
        }
        </>
    )
}