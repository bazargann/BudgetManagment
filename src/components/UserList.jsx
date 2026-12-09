import { useEffect, useState } from "react";
import axios from "axios";

export const UserList = () => {
    const [users , setUsers] = useState([]);

    useEffect(() => {
        const fetchUsers = async () => {
            const response = await axios.get("http://localhost:3001/users");
            setUsers(response.data);
        }
        fetchUsers();
    }, []);


    const handleDeleteUser = async (id) => {
        await axios.delete(`http://localhost:3001/users/${id}`);
        setUsers(users.filter((user) => user.id !== id));
    }
    
    return (
        <table className="table table-striped">
            <thead>
                <tr> 
                    <th>نام</th>
                    <th>نام خانوادگی</th>
                    <th>کد ملی</th>
                    <th>شماره تماس</th>
                    <th>ایمیل</th>
                    <th>پسورد</th>
                    <th>عملیات</th>
                </tr>
            </thead>
            <tbody>
                {users.map((user) => (
                    <tr key={user.id}>
                        <td>{user.FirstName}</td>
                        <td>{user.LastName}</td>
                        <td>{user.NationalID}</td>
                        <td>{user.PhoneNumber}</td>
                        <td>{user.Email}</td>
                        <td>{user.password}</td>
                        <td><button className="btn btn-danger" onClick={() => handleDeleteUser(user.id)}>حذف</button></td>
                    </tr>
                ))}
            </tbody>
        </table>
    )
}