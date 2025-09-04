import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function Profile() {
  const [oneValue, setOneValue] = useState("");
  const [twoValue, setTwoValue] = useState("");
  const [result, setResult] = useState("");
  const [count, setCount] = useState(0);

  const viewResult = () => {
    let sum = Number(oneValue);
    let sum1 = Number(twoValue);

    setResult(sum + sum1);
  };

  const inc = () => {
    setCount(count + 1);
  };

  return (
    <div className="container mt-5">
      <div className="card shadow p-4">
        <h3 className="text-center mb-4"> Calculator</h3>

        <div className="row mb-3">
          <div className="col-md-6">
            <input type="text" className="form-control" placeholder="Enter first value"value={oneValue} onChange={(e) => setOneValue(e.target.value)} onKeyUp={viewResult} />
          </div>
          <div className="col-md-6">
            <input type="text" className="form-control" placeholder="Enter first value"value={twoValue} onChange={(e) => setTwoValue(e.target.value)} onKeyUp={viewResult} />
          </div>
        </div>

        <div className="text-center mb-3">
          <button className="btn btn-primary px-4" onClick={viewResult}> Submit </button>
        </div>

        <div className="mb-3">
          <input type="text" className="form-control text-center fw-bold" placeholder="Result" value={result}   readOnly />
        </div>

        <div className="d-flex justify-content-between align-items-center">
          <input
            type="text" className="form-control w-50 text-center" placeholder="Count + Result" value={count + result} readOnly />
          <button className="btn btn-success ms-3" onClick={inc}>  Up  </button>
        </div>
      </div>
    </div>
  );
}

export default Profile;
