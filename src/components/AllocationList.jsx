import axios from "axios"
import { useEffect, useState } from "react"

export const AllocationList = () => {
    const [allocation, setAllocation] = useState([]);
    const [users, setUsers] = useState([]);
    const [Events, setEvents] = useState([]);
    const [search, setSearch] = useState("");

    useEffect(() => {
        const fetchAllocation = async () => {
            const response = await axios.get("http://localhost:3001/allocations")
            setAllocation(response.data)
        }
        fetchAllocation();

        const fetchUsers = async () => {
            const response = await axios.get("http://localhost:3001/users")
            setUsers(response.data)
        }
        fetchUsers();


        const fetchEvents = async () => {
            const response = await axios.get("http://localhost:3001/events");
            setEvents(response.data);
        }
        fetchEvents();



    }, []);

    const getUserName = (userId) => {
        const foundUser = users.find((res) => String(res.id) === String(userId))
        return foundUser ? foundUser.FirstName + " " + foundUser.LastName : "نامشخص"
    }


    const getEventName = (eventId) => {
        const foundEvent = Events.find((event) => String(event.id) === String(eventId));
        return foundEvent ? foundEvent.name : "نامشخص";
    };

    const filteredAllocation = allocation.filter((item) =>
        getUserName(item.userId).includes(search)
    );

    return (
        <div>
            <h1 className="text-center mt-5">لیست تخصیص ها</h1>
            <input
                className="form-control mb-3 w-25"
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="جستجوی نام کاربر..."
            />
            <table className="table table-striped">
                <thead>
                    <tr>
                        <th>نام و نام خانوادگی</th>
                        <th>رویداد</th>
                        <th>سهمیه</th>
                        <th>توضیحات</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        filteredAllocation.map((res) => (
                            <tr key={res.id}>
                                <td>{getUserName(res.userId)}</td>
                                <td>{getEventName(res.eventId)}</td>
                                <td>{res.amount}</td>
                                <td>{res.description}</td>
                            </tr>
                        ))
                    }
                </tbody>
            </table>
        </div>
    )
}