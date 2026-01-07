import { useEffect, useState } from "react"
import Friend from "./Friend";

export default function Friends(){
    const [friends,setFriends]=useState([]);
    useEffect(()=>{
         fetch('https://jsonplaceholder.typicode.com/users')
         .then(res=>res.json())
         .then(data=>setFriends(data))
    },[])
    return(
        <>
        {
            friends.map(friend=><Friend key={friend.id} friend={friend}></Friend>)
        }
        </>
    )
}