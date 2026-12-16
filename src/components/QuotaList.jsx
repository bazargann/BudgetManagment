import axios from "axios"
import { useEffect, useState } from "react"

export const AllocationQuotaList = () => {
    const [AllocationList, setAllocationList] = useState([]);
    const [Events, setEvents] = useState([]);

    
    useEffect(() => {
        const fetchAllocationList = async () => {
            const response = await axios.get("http://localhost:3001/quotas")
            setAllocationList(response.data);
        }
        fetchAllocationList();

        const fetchEvents = async () => {
            const response = await axios.get("http://localhost:3001/events");
            setEvents(response.data);
        }
        fetchEvents();

    }, []);

    const getEventName = (eventId) => {
        const foundEvent = Events.find((event) => String(event.id) === String(eventId));
        return foundEvent ? foundEvent.name : "نامشخص";
    };

    return (
        <div>
            <h2>لیست سهمیه</h2>

            <table className="table table-striped">
                <thead>
                    <tr>
                        <th>نام رویداد</th>
                        <th> سمهیه</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        AllocationList.map((Allocation) => (
                            <tr key={Allocation.id}>
                                <td>{getEventName(Allocation.eventId)}</td>
                                <td>{Allocation.value}</td>
                            </tr>
                        ))}
                </tbody>
            </table>
        </div>
    )
}