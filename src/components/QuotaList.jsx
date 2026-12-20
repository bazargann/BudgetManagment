import axios from "axios"
import { useEffect, useState } from "react"

export const QuotaList = () => {
    const [quotas, setQuotas] = useState([]);
    const [events, setEvents] = useState([]);
    const [selectedEventId, setSelectedEventId] = useState("");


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



    const filterQuotas = quotas.filter((qouta) => {
        if (selectedEventId === "") {
            return true;
        }

        return String(qouta.eventId) === String(selectedEventId);
    });

    return (
        <div>
            <h2>لیست سهمیه</h2>
            <label htmlFor="">جستجو بر اساس رویداد</label>
            <select className="form-select mb-3 w-25" value={selectedEventId} onChange={(e) => setSelectedEventId(e.target.value)}>
                <option value="">همه رویدادها</option>
                {events.map((event) => (
                    <option key={event.id} value={event.id}>
                        {event.name}
                    </option>
                ))}
            </select>

            <table className="table table-striped">
                <thead>
                    <tr>
                        <th>نام رویداد</th>
                        <th>سهمیه</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        filterQuotas.map((quota) => (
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
