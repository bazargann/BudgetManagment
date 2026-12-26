import { useState, useEffect } from "react";
import axios from "axios";


export const EventList = () => {
    const [events, setEvents] = useState([]);

        useEffect(() => {
            const fetchEvents = async () => {
                    const response = await axios.get("http://localhost:3001/events"); 
                    setEvents(response.data);
            }

            fetchEvents();
        }, []);

    return (
        <div>
            <h1>لیست رویدادها</h1>

            <table className="table table-striped">
                <thead>
                    <tr>
                        <th>نام رویداد</th>
                        <th>توضیحات</th>
                        <th>تاریخ</th>
                        <th>نوع سهمیه</th>
                        <th>مبلغ هر بسته</th>
                    </tr>
                </thead>
                <tbody>
                    {events.map((event) => (
                        <tr key={event.id}>
                            <td>{event.name}</td>
                            <td>{event.description}</td>
                            <td>{event.date}</td>
                            <td>{event.container === "count" ? "تعداد" : "مبلغ"}</td>
                            <td>{event.container === "amount" ? event.unitAmount : "-"}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
            
        </div>
    )
}