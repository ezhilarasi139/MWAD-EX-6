
import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

function Result() {
  const location = useLocation();
  const navigate = useNavigate();

  const { height, weight } = location.state || {};

  if (!height || !weight) {
    return (
      <div className="result">
        <h2>Please enter your details first.</h2>
        <button onClick={() => navigate('/bmi')}>
          Go to Calculator
        </button>
      </div>
    );
  }

  const heightInMeters = height / 100;
  const bmi = weight / (heightInMeters * heightInMeters);

  let category = '';

  if (bmi < 18.5) {
    category = 'Underweight';
  } else if (bmi < 25) {
    category = 'Normal Weight';
  } else if (bmi < 30) {
    category = 'Overweight';
  } else {
    category = 'Obese';
  }

  return (
    <div className="result">
      <h1>Your BMI Result</h1>
      <h2>{bmi.toFixed(2)}</h2>
      <h3>{category}</h3>

      <p>Height: {height} cm</p>
      <p>Weight: {weight} kg</p>

      <button onClick={() => navigate('/bmi')}>
        Calculate Again
      </button>
    </div>
  );
}

export default Result;
