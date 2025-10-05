import React from "react";
import { useLoaderData, useParams } from "react-router";
import Doctor from "../Components/Doctor";
import { setDoctorToLocalStorage } from "../Utilities/Utility";

const DoctorDetails = () => {
  const { id } = useParams();
  const doctorId = +id;
  const allDoctors = useLoaderData();
  const findDoctor = allDoctors.find((doctor) => doctor.id === doctorId);
  const { availableDays, available, Experience, Name, Speciality, Registration_Number, Doctor_image } = findDoctor;
  const today = new Date().toLocaleString("en-US", { weekday: "long" });
  const isAvailable = availableDays.includes(today);

  const handleBookAppoinmentButton = (id) => {
    setDoctorToLocalStorage(id);
  };

  return (
    <div>
      <div className="max-w-xl mx-auto text-center  p-5 mt-10 mb-5">
        <h2>Doctor’s Profile Details</h2>
        <p>
          Lorem ipsum dolor sit amet consectetur. Sit enim blandit orci tortor amet ut. Suscipit sed est fermentum
          magna. Quis vitae tempus facilisis turpis imperdiet mattis donec dignissim volutpat.
        </p>
      </div>
      <div className="flex gap-10 bg-white">
        <div className="flex-1">
          <img src={Doctor_image} alt={Name} />
        </div>
        <div className="flex-1">
          <h1 className="text-4xl">{Name}</h1>
          <h1 className="text-4xl">{available}</h1>
          <h1 className="text-4xl">{Experience}</h1>
          <h1 className="text-4xl">{Speciality}</h1>
          <h1 className="text-4xl">{Registration_Number}</h1>
          <h1 className="text-4xl">
            {availableDays.map((day) => (
              <span key={allDoctors.id}>{day}</span>
            ))}
          </h1>
        </div>
      </div>

      <div>
        <h1>Book an appoinment</h1>
        <div className="flex items-center justify-between">
          <h1>Availability</h1>
          <h1 className={`${isAvailable ? "bg-green-400" : "bg-red-500"} p-3 rounded-full`}>
            {isAvailable ? "Doctor Available Today" : "Doctor not Available Today"}
          </h1>
        </div>

        <button
          onClick={() => handleBookAppoinmentButton(id)}
          disabled={!isAvailable}
          className={`px-4 py-2 rounded text-white 
    ${isAvailable ? "bg-green-500 hover:bg-green-600 cursor-pointer" : "bg-gray-400 cursor-not-allowed"}`}
        >
          Book Appointment Now
        </button>
      </div>
    </div>
  );
};

export default DoctorDetails;
