import React, { useState } from "react";
import Doctor from "./Doctor";

const Doctors = ({ doctors }) => {
  const [visibleDoctor, setVisibleDoctor] = useState(6);

  const handleshowDoctorButton = () => {
    setVisibleDoctor(visibleDoctor + 6);
  };
  return (
    <div className="p-10">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-3">Our Best Doctors</h2>
        <p>
          Our platform connects you with verified, experienced doctors across various specialties — all at your
          convenience. Whether it's a routine checkup or urgent consultation, book appointments in minutes and receive
          quality care you can trust.
        </p>
      </div>
      <div className="grid gap-5 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {doctors.slice(0, visibleDoctor).map((doctor) => (
          <Doctor key={doctor.id} doctor={doctor}></Doctor>
        ))}
      </div>

      {visibleDoctor < doctors.length && (
        <div className="w-full mx-auto text-center py-4">
          <button onClick={handleshowDoctorButton} className="px-6 py-3 bg-primary text-white cursor-pointer">
            Load More Doctor
          </button>
        </div>
      )}
    </div>
  );
};

export default Doctors;
