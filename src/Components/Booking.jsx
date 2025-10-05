const Booking = ({ doctors, handleCancel }) => {
  const { Name, Education, Speciality } = doctors;

  return (
    <div>
      <div className="bg-white p-4 m-4">
        <h1 className="text-2xl font-bold">{Name}</h1>
        <h1 className="text-2xl">{Education}</h1>
        <h1 className="text-2xl">{Speciality}</h1>

        <button
          onClick={() => handleCancel(doctors.id)}
          className="border border-red-500 px-8 py-3 rounded-full mt-10 cursor-pointer"
        >
          Cancel Booking
        </button>
      </div>
    </div>
  );
};

export default Booking;
