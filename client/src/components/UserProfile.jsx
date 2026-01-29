import React, { useState } from "react";
import SiderBar from "./SiderBar";
import UserProfileContent from "./UserProfileContent";

function UserProfile() {

  const [activation, setActivation] = useState('dashboard');

  return (
    <>
      <div className="container-fluid">
        <div className="row">
          <SiderBar activation={activation} setActivation={setActivation} />
          <main className="col-md-9 ms-sm-auto col-lg-10 px-md-4 border">           
            <UserProfileContent activation={activation} setActivation={setActivation} />            
          </main>
        </div>
      </div>
    </>
  );
}

export default UserProfile;
