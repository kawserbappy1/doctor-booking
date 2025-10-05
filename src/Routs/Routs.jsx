import { createBrowserRouter } from "react-router";
import Lyout from "../Lyout/Lyout";
import Home from "../Pages/Home";
import MyBooking from "../Pages/MyBooking";
import Blogs from "../Pages/Blogs";
import DoctorDetails from "../Components/DoctorDetails";
import Error from "../Pages/Error";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Lyout,
    children: [
      {
        index: true,
        loader: () => fetch("/doctors.json"),
        Component: Home,
      },
      {
        path: "/booking",
        Component: MyBooking,
        loader: () => fetch("/doctors.json"),
      },
      {
        path: "/blogs",
        Component: Blogs,
      },
      {
        path: "/doctor-details/:id",
        Component: DoctorDetails,
        errorElement: <Error></Error>,
        loader: () => fetch("/doctors.json"),
      },
      {
        path: "/contact",
        Component: Error,
      },
      {
        path: "*",
        Component: Error,
      },
    ],
  },
]);
