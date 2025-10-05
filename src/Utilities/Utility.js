import Swal from "sweetalert2";

export const getDataFromLocalStorage = () => {
  const getDataStr = localStorage.getItem("doctolist");
  if (getDataStr) {
    const getDoctorDataParse = JSON.parse(getDataStr);
    return getDoctorDataParse;
  } else {
    return [];
  }
};
export const setDoctorToLocalStorage = (id) => {
  const prevDoctoDataLS = getDataFromLocalStorage();
  if (prevDoctoDataLS.includes(id)) {
    Swal.fire({
      icon: "error",
      title: "Oops...",
      text: "Something went wrong!",
      footer: '<a href="#">Why do I have this issue?</a>',
    });
  } else {
    prevDoctoDataLS.push(id);
    Swal.fire({
      title: "Good job!",
      text: "Your Docotor Item add to Local storage",
      icon: "success",
    });
    const doctorData = JSON.stringify(prevDoctoDataLS);
    localStorage.setItem("doctolist", doctorData);
  }
};

export const removeDoctorFromLocalStorage = (id) => {
  const storedData = localStorage.getItem("doctolist");
  if (!storedData) return;

  const doctorList = JSON.parse(storedData);
  const updatedList = doctorList.filter((doctorId) => parseInt(doctorId) !== parseInt(id));

  localStorage.setItem("doctolist", JSON.stringify(updatedList));
};
