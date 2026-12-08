# Ex06 BMI Calculator
## NAME : EZHILARASI N
## REG NO : 212224040088
## Date: 08.12.2026

## AIM
To develop a responsive and interactive Body Mass Index (BMI) Calculator using React that allows users to input their height and weight, and calculates their BMI to categorize their health status (e.g., Underweight, Normal, Overweight, Obese).

## DESIGN STEPS

### STEP 1: Initialize React Project

<li>Create a new React app using create-react-app.</li>
<li>Install React Router using:</li>
npm install react-router-dom

### STEP 2: Set Up Routing

Create routing structure with react-router-dom:

<li>Home route (/) – Intro or Navigation</li>

<li>BMI Calculator route (/bmi)</li>

<li>Result route (/result)</li>

### STEP 3: Design the BMI Form Page

<li>Create a form to accept Height (in cm or m) and Weight (in kg).</li>

<li>On form submit, navigate to the result page with entered values via URL query params or context/state.</li>

## STEP 4: Handle Input Validation

<li>Check if height and weight are valid numbers.</li>

<li>Optionally, show error messages for invalid inputs.</li>

### STEP 5: Perform BMI Calculation

<li>In the result component:

<li>Extract height and weight from the route (URL or passed state).</li>

<li>Apply the BMI formula:</li>

![image](https://github.com/user-attachments/assets/ec785506-c96b-489e-8783-fb1a5d36101a)
​
 
<li>Convert height from cm to m if needed.</li></li>

### STEP 6: Display Result

<li>Show calculated BMI.</li>

<li>Show category based on BMI range:

<li>Underweight, Normal, Overweight, Obese, etc.</li></li>

### STEP 7: Navigation Options

<li>Provide a button to go back to the BMI form to calculate again.</li>

### STEP 8: Enhancements

<li>Add styling using CSS or Tailwind.</li>

## PROGRAM

Home.jsx
```

import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="home">
      <h1>BMI Calculator</h1>
      <h2>Check Your Body Mass Index</h2>
      <p>
        Welcome to BMI Calculator!
        Enter your height and weight to
        calculate your BMI and know your
        health category.
      </p>

      <Link to="/bmi">
        <button>Calculate BMI</button>
      </Link>
    </div>
  );
}

export default Home;

```
BMICalculator.jsx

```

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

```
Result.jsx

```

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

```
App.jsx

```

import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Home from './components/Home';
import BMICalculator from './components/BMICalculator';
import Result from './components/Result';

import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/bmi" element={<BMICalculator />} />
        <Route path="/result" element={<Result />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

```
App.css

```

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: Arial, sans-serif;
  background: linear-gradient(135deg, #dbeafe, #ede9fe);
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
}

.home,
.calculator,
.result {
  background: white;
  width: 100%;
  max-width: 450px;
  padding: 40px 30px;
  border-radius: 20px;
  text-align: center;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.12);
}

h1 {
  color: #4338ca;
  margin-bottom: 20px;
}

h2 {
  color: #333;
  margin-bottom: 15px;
}

p {
  color: #555;
  line-height: 1.6;
  margin-bottom: 20px;
}

form {
  display: flex;
  flex-direction: column;
  text-align: left;
}

label {
  margin: 12px 0 8px;
  font-weight: bold;
  color: #333;
}

input {
  padding: 13px;
  border: 1px solid #ccc;
  border-radius: 8px;
  font-size: 16px;
  outline: none;
}

input:focus {
  border-color: #6366f1;
}

button {
  background: #4f46e5;
  color: white;
  border: none;
  padding: 13px 25px;
  margin-top: 22px;
  border-radius: 8px;
  font-size: 16px;
  cursor: pointer;
  transition: 0.3s;
}

button:hover {
  background: #3730a3;
  transform: translateY(-2px);
}

.error {
  color: red;
  margin-top: 12px;
  margin-bottom: 0;
}

.result h2 {
  font-size: 45px;
  color: #4f46e5;
}

.result h3 {
  color: #16a34a;
  margin-bottom: 20px;
  font-size: 24px;
}

@media (max-width: 480px) {
  .home,
  .calculator,
  .result {
    padding: 30px 20px;
  }

  h1 {
    font-size: 26px;
  }
}

```



## OUTPUT

<img width="1920" height="1200" alt="image" src="https://github.com/user-attachments/assets/8863e35d-09aa-4588-a1b9-0cfc5294965c" />

<img width="1920" height="1200" alt="image" src="https://github.com/user-attachments/assets/233714ef-d64e-4511-944c-09608395223c" />

<img width="1920" height="1200" alt="image" src="https://github.com/user-attachments/assets/3f2d0739-e8c7-4393-90da-2440cd293113" />


## RESULT
The BMI Calculator successfully takes user input for height and weight, performs the BMI calculation in real-time using React state and event handling, and displays the BMI value along with the corresponding health category.
