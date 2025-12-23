export const UserAPI={
    list(){
        const userStr=localStorage.getItem('users');
        const users=userStr?JSON.parse(userStr):[];
        return users;
    },
    add(user:any){
        let users=UserAPI.list();
        if(!user.id){
            user.id=users.length;
        }
        users.push(user);
        localStorage.setItem('users',JSON.stringify(users));
    },
    find(userId:any){
        return UserAPI.list().find((user:any)=>user.id===userId);
    }
}