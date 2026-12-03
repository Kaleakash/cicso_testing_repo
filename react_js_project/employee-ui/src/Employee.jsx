import { useState } from "react";
function Employee() {
    let [id,setId]=useState(100)
    let [name,setName]=useState("John")

    return (
        <div>
            <p>Id is {id} Name is {name}</p>
        </div>
    )
}

export default Employee