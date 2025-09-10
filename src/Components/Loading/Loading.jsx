import React from "react";

export const Loading = () => {
  return (
    <div style={{ height: "600px" }} className="d-flex justify-content-center align-items-center w-100">
      <div className="spinner-border text-secondary w-25 h-25" role="status">
        <span className="visually-hidden">Loading...</span>
      </div>
    </div>
  );
};
