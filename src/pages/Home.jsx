import React, { useEffect, useState } from 'react'
import axios from 'axios';
import { Link, useResolvedPath } from 'react-router-dom';
import User from "../components/User.jsx";

function Home() {
    const [users, setUsers] = useState([])
    async function fetchUsers() {
        const { data } = await axios.get("https://jsonplaceholder.typicode.com/users")
        setUsers(data);
        console.log(data);
    }

    useEffect(() => {
        setTimeout(() => {
            fetchUsers();
        }, 2000);
    }, [])

    function renderUsers() {
        return users.map(user => (
            <Link key={user.id} to={`/users/${user.id}`}>
                <User id={user.id} name={user.name} email={user.email} username={user.username} />
            </Link>
        ))
    }
    
    function renderSkeletonLoading() {
        return<h1>Loading...</h1>
    }
    
    return (
        <div>
            {users.length ? renderUsers() : renderSkeletonLoading()}
        </div>
    );
}

export default Home;