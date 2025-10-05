import React from "react";
import { Link } from "react-router";

const Doctor = ({ doctor }) => {
  const { id, available, Experience, Name, Speciality, Registration_Number, Doctor_image } = doctor;
  return (
    <div className="bg-white p-4 shadow-lg rounded-xl">
      <div>
        <img src={Doctor_image} alt={Name} className="size-[450px] object-cover" />
      </div>
      <div className="py-3 flex gap-5">
        <button
          className={`text-white px-4 py-2 bg-black/70 rounded-full capitalize ${
            available === "available" ? "bg-green-500" : "bg-red-500"
          }`}
        >
          {available}
        </button>
        <button className="text-black px-4 py-2 bg-green-200/70 rounded-full">{Experience} + Experience</button>
      </div>
      <div>
        <h3 className="text-3xl font-bold">{Name}</h3>
        <h5 className="text-2xl text-black/50 py-1">{Speciality}</h5>
        <h5 className="text-2xl text-black/50">{Registration_Number}</h5>
      </div>
      <Link to={`/doctor-details/${id}`}>
        <button className="w-full border border-gray-400 py-2 text-center rounded-full cursor-pointer">
          View Details
        </button>
      </Link>
    </div>
  );
};

export default Doctor;
