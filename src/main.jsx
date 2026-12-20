import { createRoot } from "react-dom/client";
import "bootstrap/dist/css/bootstrap.rtl.min.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Login from "./Login";
import AdminPanel from "./AdminPanel";
import { Dashboard } from "./components/Dashboard";
import { AddAllocation } from "./components/AddAllocation";
import { AllocationList } from "./components/AllocationList";
import { AddUser } from "./components/AddUser";
import { UserList } from "./components/UserList";
import { AddEvent } from "./components/AddEvent";
import { EventList } from "./components/EventList";
import { AddQuota } from "./components/AddQuota";
import { QuotaList } from "./components/QuotaList";
import { AdminOnly } from "./components/AdminOnly";
import { MyAllocation } from "./components/MyAllocation";

document.documentElement.dir = "rtl";

createRoot(document.getElementById("root")).render(
    <BrowserRouter>
        <Routes>
            <Route path="/" element={<AdminPanel />}>
                <Route path="dashboard" element={<Dashboard />} />
                <Route path="MyAllocation" element={<MyAllocation />} />

                <Route element={<AdminOnly />}>
                    <Route path="AddAllocation" element={<AddAllocation />} />
                    <Route path="AllocationList" element={<AllocationList />} />
                    <Route path="AddUser" element={<AddUser />} />
                    <Route path="UserList" element={<UserList />} />
                    <Route path="AddEvent" element={<AddEvent />} />
                    <Route path="EventList" element={<EventList />} />
                    <Route path="AddQuota" element={<AddQuota />} />
                    <Route path="QuotaList" element={<QuotaList />} />
                </Route>
                <Route path="*" element={<h1>صفحه مورد نظر یافت نشد</h1>} />
            </Route>

            <Route path="/login" element={<Login />} />
        </Routes>
    </BrowserRouter>
);
