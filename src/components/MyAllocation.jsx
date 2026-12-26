import axios from "axios";
import { useEffect, useState, useReducer } from "react"



const initialState = {
    firstName: "",
    lastName: "",
    nationalId: "",
    phone: "",
    province: "",
    city: "",
    address: "",
    postalCode: "",
    familySize: "",
    description: "",
};


function formReducer(state, action) {
    switch (action.type) {
        case "change":
            return { ...state, [action.field]: action.value };
        case "reset":
            return initialState
        default:
            return state;
    }
}



export const MyAllocation = () => {
    const [allocation, setAllocation] = useState([]);
    const [events, setEvents] = useState([]);
    const [selectAllocation, setSelectAllocation] = useState(null);

    const [formData, dispatch] = useReducer(formReducer, initialState);



    const loggedUser = JSON.parse(localStorage.getItem("loggedUser"));


    useEffect(() => {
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
        const foundEvent = events.find((item) => String(item.id) === String(eventId));
        return foundEvent ? foundEvent.name : "نامشخص";
    };

    const myAllocation = allocation.filter((item) => {
        return String(item.userId) === String(loggedUser.id)
    });


    const selectHandler = (item) => {
        setSelectAllocation(item);
    };


    const changeHandler = (e) => {
        dispatch({ type: "change", field: e.target.name, value: e.target.value });
        dispatch({ type: "reset" });
    }

    

    return (

        <div>
            <h2>تخصیص های من</h2>

            <table className="table table-striped">
                <thead>
                    <tr>
                        <th>رویداد</th>
                        <th>مقدار</th>
                        <th>توضیحات</th>
                        <th>عملیات</th>

                    </tr>
                </thead>
                <tbody>
                    {
                        myAllocation.map((item) =>
                            <tr key={item.id}>
                                <td>{getEventName(item.eventId)}</td>
                                <td>{item.amount}</td>
                                <td>{item.description}</td>
                                <td>
                                    <button className="btn btn-success btn-sm" onClick={() => selectHandler(item)}>
                                        ثبت درخواست
                                    </button>
                                </td>
                            </tr>

                        )
                    }
                </tbody>
            </table>

            {selectAllocation && (
                <div className="mt-4">
                    <h5>درخواست برای: {getEventName(selectAllocation.eventId)}</h5>
                </div>
            )}


            <form style={{ maxWidth: "400px" }}>
                <input
                    type="text"
                    className="form-control mb-3"
                    placeholder="نام متقاضی"
                    name="firstName"
                    value={formData.firstName}
                    onChange={changeHandler}
                />

                <input
                    type="text"
                    className="form-control mb-3"
                    placeholder="نام خانوادگی متقاضی"
                    name="lastName"
                    value={formData.lastName}
                    onChange={changeHandler}
                />


                <input type="text"
                    className="form-control mb-3"
                    placeholder="کد ملی"
                    name="nationalId"
                    value={formData.nationalId}
                    onChange={changeHandler}
                />

                <input type="text"
                    className="form-control mb-3"
                    placeholder=" موبایل"
                    name="phone"
                    value={formData.phone}
                    onChange={changeHandler}
                />

                <input type="text"
                    className="form-control mb-3"
                    placeholder=" استان"
                    name="province"
                    value={formData.province}
                    onChange={changeHandler}
                />

                <input type="text"
                    className="form-control mb-3"
                    placeholder=" شهرستان"
                    name="city"
                    value={formData.city}
                    onChange={changeHandler}
                />

                <textarea
                    className="form-control mb-3"
                    placeholder="آدرس"
                    name="address"
                    value={formData.address}
                    onChange={changeHandler}>
                  </textarea>

                <input type="number"
                    className="form-control mb-3"
                    placeholder=" کد پستی"
                    name="postalCode"
                    value={formData.postalCode}
                    onChange={changeHandler}
                />

                <input type="number"
                    className="form-control mb-3"
                    placeholder=" تعداد خانواده"
                    name="familySize"
                    value={formData.familySize}
                    onChange={changeHandler}
                />

                  <textarea
                    className="form-control mb-3"
                    placeholder="توضیحات"
                    name="description"
                    value={formData.description}
                    onChange={changeHandler}>
                  </textarea>
                    
               



                <button type="submit" className="btn btn-success w-100">ارسال درخواست</button>
            </form>

        </div>
    )
}