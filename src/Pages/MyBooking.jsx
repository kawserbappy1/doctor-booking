import React, { useEffect, useState } from "react";
import { useLoaderData } from "react-router";
import { getDataFromLocalStorage, removeDoctorFromLocalStorage } from "../Utilities/Utility";
import Booking from "../Components/Booking";
import { BarChart, Bar, XAxis, YAxis } from "recharts";

const MyBooking = () => {
  const [bookingDoctor, setBookingDoctor] = useState([]);
  const doctorList = useLoaderData();
  useEffect(() => {
    const storedDoctorList = getDataFromLocalStorage();
    const convertedDoctorlist = storedDoctorList.map((docotorlist) => parseInt(docotorlist));
    const filteredDoctorList = doctorList.filter((doctors) => convertedDoctorlist.includes(doctors.id));
    setBookingDoctor(filteredDoctorList);
  }, [doctorList]);

  const handleCancel = (id) => {
    // remove from localStorage
    removeDoctorFromLocalStorage(id);
    // remove from state
    setBookingDoctor((prev) => prev.filter((doc) => doc.id !== id));
  };
  const data = bookingDoctor;

  const getPath = (x, y, width, height) =>
    `M${x},${y + height}
   C${x + width / 3},${y + height} ${x + width / 2},${y + height / 3} ${x + width / 2}, ${y}
   C${x + width / 2},${y + height / 3} ${x + (2 * width) / 3},${y + height} ${x + width}, ${y + height}
   Z`;

  const TriangleBar = (props) => {
    const { fill, x, y, width, height } = props;

    return <path d={getPath(x, y, width, height)} stroke="none" fill={fill} />;
  };

  return (
    <div>
      {bookingDoctor.length > 0 && (
        <div>
          <BarChart width={600} height={300} data={data}>
            <XAxis dataKey="id" />
            <YAxis />
            <Bar dataKey="Experience" fill="#8884d8" shape={<TriangleBar />} />
          </BarChart>
        </div>
      )}

      <div>
        {bookingDoctor.map((doctors) => (
          <Booking key={doctors.id} doctors={doctors} handleCancel={handleCancel}></Booking>
        ))}
      </div>
    </div>
  );
};

export default MyBooking;
