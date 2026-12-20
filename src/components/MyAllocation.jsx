import axios from "axios";
import { useEffect, useState } from "react"

export const MyAllocation = () => {
    const [allocation , setAllocation] = useState([]);
    const [events , setEvents] = useState([]);

    const loggedUser = JSON.parse(localStorage.getItem("loggedUser"));


    useEffect (() => {
        const fetchAllocation = async () => {
            const response = await axios.get("http://localhost:3001/allocations")
            setAllocation(response.data);
        }
        fetchAllocation();


        const fetchEvents = async () => {
            const response = await axios.get("http://localhost:3001/events")
            setEvents(response.data);
        }

        fetchEvents();
    }, []);



    const getEventName = (eventId) => {
        const foundEvent = events.find((item) => String(item.id) ===  String(eventId));
        return foundEvent ? foundEvent.name : "نامشخص";
    };

    const myAllocation = allocation.filter((item) => {
        return String(item.userId) === String(loggedUser.id)
    });

    return(

        <div>
                <h2>تخصیص های من</h2>

                <table className="table table-striped">
                    <thead>
                        <tr>
                            <th>رویداد</th>
                            <th>مقدار</th>
                            <th>توضیحات</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            myAllocation.map((item) =>
                                <tr key={item.id}>
                                    <td>{getEventName(item.eventId)}</td>
                                    <td>{item.amount}</td>
                                    <td>{item.description}</td>
                                </tr>
                            
                            )
                        }
                    </tbody>
                </table>


        </div>
    )
}