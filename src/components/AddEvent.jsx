import { useState } from "react";
import axios from "axios";

export const AddEvent = () => {
    const [eventDescription, setEventDescription] = useState("");
    const [eventName, setEventName] = useState("");
    const [container, setContainer] = useState("");
    const [eventDate, setEventDate] = useState("");
    const [unitAmount, setUnitAmount] = useState("");



    const formHandler = async (e) => {
        e.preventDefault();
        const newEvent = {
            name: eventName,
            description: eventDescription,
            container: container,
            date: eventDate,
            unitAmount: Number(unitAmount)
        };


        await axios.post("http://localhost:3001/events", newEvent);
        setEventDescription("");
        setEventName("");
        setContainer("");
        setEventDate("");
        setUnitAmount("");
    }

    return (
        <div>
            

            <form style={{ maxWidth: "400px" }} className="mx-auto mt-5" onSubmit={formHandler}>
                <h3>ایجاد رویداد</h3>

                <input type="text" className="form-control mb-3" placeholder="نام رویداد" onChange={(e) => setEventName(e.target.value)} value={eventName} />

                <select className="form-select mb-3" aria-label="Default select example" onChange={(e) => setContainer(e.target.value)} value={container}>
                    <option value="">نوع سهمیه</option>
                    <option value="count">تعداد</option>
                    <option value="amount">مبلغ</option>
                </select>
                
                {container === "amount" && (

                    <input type="number"
                    placeholder="مبلغ هر بسته (تومان)" 
                    className="form-control mb-3"
                    value={unitAmount} 
                    onChange={(e) => setUnitAmount(e.target.value)}
                     />
                )}


                <input type="date" className="form-control mb-3" onChange={(e) => setEventDate(e.target.value)} value={eventDate} />
                
                <textarea className="form-control mb-3" placeholder="توضیحات" value={eventDescription} onChange={(e) => setEventDescription(e.target.value)} />
                <button type="submit" className="btn btn-success w-100">ثبت</button>
            </form>
        </div>
    )
}