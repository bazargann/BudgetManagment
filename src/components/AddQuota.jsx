import { useEffect, useState } from "react";
import axios from "axios";

export const AddQuota = () => {
    const [events, setEvents] = useState([]);
    const [eventId, setEventId] = useState("");
    const [quotaValue, setQuotaValue] = useState("");

    useEffect(() => {
        const fetchEvents = async () => {
            const response = await axios.get("http://localhost:3001/events");
            setEvents(response.data);
        };
        fetchEvents();
    }, []);

    const resetForm = () => {
        setEventId("");
        setQuotaValue("");
    };

    const formHandler = async (e) => {
        e.preventDefault();

        const newQuota = {
            eventId: eventId,
            value: Number(quotaValue),
        };

        await axios.post("http://localhost:3001/quotas", newQuota);
        resetForm();
    };

    return (
        <div>
            <form style={{ maxWidth: "400px" }} className="mx-auto mt-5" onSubmit={formHandler}>
                <h3>ایجاد سهمیه</h3>

                
                <select className="form-select mb-3" name="eventId" id="eventId" value={eventId} onChange={(e) => setEventId(e.target.value)}>
                    <option value="">انتخاب رویداد</option>
                    {events.map((event) => (
                        <option key={event.id} value={event.id}>
                            {event.name}
                        </option>
                    ))}
                </select>

                
                <input
                    type="number"
                    name="quotaValue"
                    id="quotaValue"
                    placeholder="مقدار سهمیه"
                    value={quotaValue}
                    onChange={(e) => setQuotaValue(e.target.value)}
                    className="form-control mb-3"
                />

                <button type="submit" className="btn btn-success w-100">ثبت</button>
            </form>
        </div>
    );
};