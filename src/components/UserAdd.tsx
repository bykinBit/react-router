import React from "react";
import { useNavigate } from "../react-router";
import { UserAPI } from "../utils";
function UserAdd(){
    const nameRef=React.useRef(null);
    const navigate=useNavigate();
    const handleSubmit=(event:any)=>{
        event.preventDefault();
        let name=nameRef.current.value;
        UserAPI.add({name});
        navigate('/user/list');
    }
    return (
        <form onSubmit={handleSubmit}>
            <input type="text" ref={nameRef}/>
            <button type="submit">add user</button>
        </form>
    )
}
export default UserAdd;