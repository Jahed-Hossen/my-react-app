export default function Friend({friend}){
    console.log(friend)
    return(
        <>
        <h3>name: {friend.name}</h3>
        <h4>user Name: {friend.username}</h4>
        </>
    )
}