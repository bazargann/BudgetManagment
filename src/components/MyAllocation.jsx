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



    const getEventName = () => {
        const foundEvent = events.find((item) => String(events.id) ===  String(eventID));
        return foundEvent ? events.name : "نامشخص";
    };

    const MyAllocation = allocation.filter((item) => {
        return String(item.userID) === String(loggedUser.id)
    });

    return(

        <div>
                <h2>تخصیص های من</h2>

                <table>
                    <thead>
                        <tr>
                            <th>رویداد</th>
                            <th>مقدار</th>
                            <th>توضیحات</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            MyAllocation.map((item) =>
                                <tr key={item.id}>
                                    <th>{getEventName(item.userId)}</th>
                                    <th>{item.amount}</th>
                                    <th>{item.description}</th>

                                </tr>
                            
                            )
                        }
                    </tbody>
                </table>


        </div>
    )
}