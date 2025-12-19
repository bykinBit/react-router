import React from "react";
import { useLocation } from "../react-router";
function UserDetail(){
    const {location}=useLocation();
    return (
        <div>
            {location.state.name}
        </div>
    )
}
export default UserDetail;