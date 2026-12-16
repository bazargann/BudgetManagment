import axios from "axios"
import { useEffect, useState } from "react"

export const QuotaList = () => {
    const [quotas, setQuotas] = useState([]);
    const [events, setEvents] = useState([]);


    useEffect(() => {
        const fetchQuotas = async () => {
            const response = await axios.get("http://localhost:3001/quotas")
            setQuotas(response.data);
        }
        fetchQuotas();

        const fetchEvents = async () => {
            const response = await axios.get("http://localhost:3001/events");
            setEvents(response.data);
        }
        fetchEvents();

    }, []);

    const getEventName = (eventId) => {
        const foundEvent = events.find((event) => String(event.id) === String(eventId));
        return foundEvent ? foundEvent.name : "نامشخص";
    };

    return (
        <div>
            <h2>لیست سهمیه</h2>

            <table className="table table-striped">
                <thead>
                    <tr>
                        <th>نام رویداد</th>
                        <th>سهمیه</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        quotas.map((quota) => (
                            <tr key={quota.id}>
                                <td>{getEventName(quota.eventId)}</td>
                                <td>{quota.value}</td>
                            </tr>
                        ))}
                </tbody>
            </table>
        </div>
    )
}
