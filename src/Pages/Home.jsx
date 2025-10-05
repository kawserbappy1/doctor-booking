// export default Home;

import React from "react";
import Banner from "../Components/Banner";
import { useLoaderData, useNavigation } from "react-router-dom";
import Doctors from "../Components/Doctors";

const Home = () => {
  const doctors = useLoaderData();
  const navigation = useNavigation();

  // Spinner while loading
  if (navigation.state === "loading") {
    return (
      <div className="flex items-center justify-center h-screen">
        <span className="loading loading-spinner loading-lg text-blue-600"></span>
      </div>
    );
  }

  return (
    <div className="max-w-[1280px] mx-auto">
      <Banner />
      <Doctors doctors={doctors} />
    </div>
  );
};

export default Home;
