import React, { useEffect, useState } from 'react'
import axios from 'axios';
import { useResolvedPath } from 'react-router-dom';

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
        }, 500);
    }, [])

    return (
        <div>
            {users.map((user) => {
                return (
                    <div style={{ border:`${pixels} solid black` }}>
                        <div>{user.id}</div>
                        <div>{user.name}</div>
                        <div>{user.email}</div>
                        <div>{user.username}</div>
                    </div>
                );
            }) }
        </div>
    );
}

export default Home;