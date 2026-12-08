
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
