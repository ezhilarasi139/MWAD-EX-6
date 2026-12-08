
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function BMICalculator() {
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const calculateBMI = (e) => {
    e.preventDefault();

    if (height <= 0 || weight <= 0 || !height || !weight) {
      setError('Please enter valid height and weight');
      return;
    }

    navigate('/result', {
      state: {
        height: Number(height),
        weight: Number(weight)
      }
    });
  };

  return (
    <div className="calculator">
      <h1>BMI Calculator</h1>

      <form onSubmit={calculateBMI}>
        <label>Height (cm)</label>
        <input
          type="number"
          value={height}
          onChange={(e) => setHeight(e.target.value)}
          placeholder="Enter height in cm"
          required
        />

        <label>Weight (kg)</label>
        <input
          type="number"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
          placeholder="Enter weight in kg"
          required
        />

        {error && <p className="error">{error}</p>}

        <button type="submit">Calculate</button>
      </form>
    </div>
  );
}

export default BMICalculator;
