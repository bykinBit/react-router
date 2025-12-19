import React from 'react';
import { BrowserRouter, HashRouter, Routes, Route, Link } from './react-router-dom'
import Home from './components/Home';
import User from './components/User';
import Profile from './components/Profile';
import Post from './components/Post';
import UserList from './components/UserList';
import UserAdd from './components/UserAdd';
import UserDetail from './components/UserDetail';
function App() {
    return (
        <BrowserRouter>
            <ul>
                <li><Link to='/'>首页</Link></li>
                <li><Link to='/user'>用户管理</Link></li>
                <li><Link to='/profile'>个人中心</Link></li>
            </ul>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/user" element={<User />}>
                    <Route path="list" element={<UserList />} />
                    <Route path="add" element={<UserAdd />} />
                    <Route path="detail/:id" element={<UserDetail />} />
                </Route>
                <Route path="/profile" element={<Profile />} />
                <Route path="/post/:id" element={<Post />} />
            </Routes>
        </BrowserRouter>
    )
}
export default App;