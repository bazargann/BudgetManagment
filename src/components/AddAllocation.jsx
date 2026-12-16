import { useEffect, useState } from "react";
import axios from "axios";


export const AddAllocation = () => {

    const [searchTerm, setSearchTerm] = useState("");
    const [users, setUsers] = useState([]);
    const [selectedUser, setSelectedUser] = useState(null);
    const [message, setMessage] = useState("");
    const [event, setShowEvent] = useState("");
    const [quota, setShowQuota] = useState("");
    const [description, setShowDescription] = useState("");
    const [events, setEvents] = useState([]);
    const [quotas, setQuotas] = useState([]);
    const [messageQuota, setMessageQuota] = useState("");
    const [allocations, setAllocations] = useState([]);

    const term = searchTerm.trim();

    const selectedQuota = quotas.find((q) => String(q.eventId) === String(event));


    useEffect(() => {
        const fetchUsers = async () => {
            const response = await axios.get("http://localhost:3001/users");
            setUsers(response.data);
        }
        fetchUsers();

        const fetchEvents = async () => {
            const response = await axios.get("http://localhost:3001/events");
            setEvents(response.data);
        }
        fetchEvents();


        const fetchQuotas = async () => {
            const response = await axios.get("http://localhost:3001/quotas")
            setQuotas(response.data)
        }
        fetchQuotas();

        const fetchAllocation = async () => {
            const response = await axios.get("http://localhost:3001/allocations")
            setAllocations(response.data)
        }
        fetchAllocation ();


    }, []);


    const SearchUSer = () => {
        const foundUser = users.find(user => {

            return user.FirstName === term || user.LastName === term || user.NationalID === term
        })
        if (foundUser) {
            setSelectedUser(foundUser);
            setMessage(foundUser.FirstName + " " + foundUser.LastName);
        } else {
            setSelectedUser(null)
            setMessage("کاربر یافت نشد")
        }
    };

    const formHandler = async (e) => {

        e.preventDefault()

        if (!selectedUser) {
            setMessage("اول یک کاربر را جستجو کن");
            return;
        }

        if (!selectedQuota) {
            setMessage("برای این رویداد سهمیه‌ای ثبت نشده است");
            return;
        }

        if (Number(quota) <= 0) {
            setMessageQuota("مبلغ باید بیشتر از صفر باشد");
            return;
        }

        if (Number(quota) > selectedQuota.value) {
            setMessageQuota("مبلغ نمی‌تواند از سقف سهمیه بیشتر باشد");
            return;
        }

        const newAllocation = {
            userId: selectedUser.id,
            eventId: event,
            amount: Number(quota),
            description: description,
        };

        const response = await axios.post("http://localhost:3001/allocations", newAllocation);
        setAllocations([...allocations, response.data]);
        resAllocations();

    }


    const resAllocations = () => {
        setShowDescription("");
        setShowQuota("");
        setShowEvent("");
        setSelectedUser(null);
        setSearchTerm("");
        setMessageQuota("");
        setMessage("سهمیه با موفقیت ثبت شد")
    }


    let usedAmount = 0;
    allocations.forEach((item) => {
        if (String(item.eventId) === String(event)) {
            usedAmount = usedAmount + item.amount;
        }
    });

    const remaining = selectedQuota ? selectedQuota.value - usedAmount : 0;

    return (
        <>
            <h1 className="text-center mt-5">تخصیص سهمیه</h1>
            <form style={{ maxWidth: "400px" }} className="mx-auto mt-5" onSubmit={formHandler}>


                <input type="text" className="form-control mb-3 w-100" placeholder="جستجوی نام  کاربر" onChange={(e) => setSearchTerm(e.target.value)} name="searchUser" value={searchTerm} />

                <button type="button" className="btn btn-primary mb-3 w-100" onClick={SearchUSer}>جستجو</button>

                <p>{message}</p>


                <select className="form-select mb-3" aria-label="Default select example" onChange={(e) => setShowEvent(e.target.value)} value={event} name="event">
                    <option value="">انتخاب رویداد</option>
                    {
                        events.map((eventItem) => (
                            <option key={eventItem.id} value={eventItem.id}>{eventItem.name}</option>
                        ))
                    }
                </select>

                {selectedQuota && <p>سقف سهمیه این رویداد: {selectedQuota.value}</p>}
                {event && !selectedQuota && <p>برای این رویداد سهمیه‌ای ثبت نشده است</p>}

                <input type="number" className="form-control mb-3" placeholder="مقدار سهمیه" onChange={(e) => setShowQuota(e.target.value)} value={quota} name="quota" />
                {selectedQuota && (
                    <div>
                        <p>سقف سهمیه این رویداد: {selectedQuota.value}</p>
                        <p>تخصیص داده‌شده: {usedAmount}</p>
                        <p>باقی‌مانده: {remaining}</p>
                    </div>
                )}
                <p>{messageQuota}</p>
                <textarea className="form-control mb-3" placeholder="توضیحات" rows="3" onChange={(e) => setShowDescription(e.target.value)} value={description} name="description"></textarea>
                <button type="submit" className="btn btn-success w-100">ثبت</button>
            </form>
        </>
    )
}