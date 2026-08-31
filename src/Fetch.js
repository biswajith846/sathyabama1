import { useState, useEffect } from 'react';

const Fetch = () => {
    const [users, setUsers] = useState([]);

    useEffect(() => {
        getuservalues();
    },[]);

    const getuservalues = async () => {
        const response = await fetch('https://typicode.com'); 
        const data = await response.json();
       
        setUsers(data); 
    };

    return (
        <div>
            {users.map((user) => (
                <div key={user.id}>
                    <h3>{user.name}</h3>
                    <p>{user.email}</p>
                    <p>{user.phone}</p>
                </div>
            ))}
        </div>
    );
};

export default Fetch;
