import React from "react";
import { Link } from "../react-router-dom";
function UserList(){
    return (
        <ul>
            <li>
                <Link to="/user/detail/1" state={{name:'zhangsan'}}>张三</Link>
                <Link to="/user/detail/2" state={{name:'lisi'}}>李四</Link>
            </li>
        </ul>
    )
}
export default UserList;