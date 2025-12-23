import React from "react";
import { useLocation,useParams} from "../react-router";
import { UserAPI } from "../utils";

interface User {
    id: number | string;
    name: string;
}

function UserDetail(){
    const [user,setUser]=React.useState<User | null>(null);
    const location=useLocation();
    const params=useParams();
    React.useEffect(()=>{
        let currentUser: User | null = location.state || null;
        if(!currentUser){
            currentUser=UserAPI.find(params.id);
        }
        setUser(currentUser);
    },[location.state, params.id]);
    return (
        <div>
            {user?`${user.id}:${user.name}`:'-'}
        </div>
    )
}
export default UserDetail;