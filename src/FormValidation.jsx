import React, { useState } from 'react'


function FormValidation() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  
  const validateForm = () => {
    let newErrors = {};

    if (!name.trim()) newErrors.name = "This field is required.";
    if (!email.trim()) {
      newErrors.email = "This field is required.";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = "Enter a valid email address.";
    }

    if (!password.trim()) {
      newErrors.password = "This field is required.";
    } else if (password.length < 6) {
      newErrors.password = "Password must be at least 6 characters.";
    }

    if (!confirmPassword.trim()) {
      newErrors.confirmPassword = "This field is required.";
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  
  const handleSubmit = (e) => {
    e.preventDefault();

    if (validateForm()) {
      setSuccess("Registration Successful!");
      setErrors({});
      
    } else {
      setSuccess("");
    }
  };

  
  const handleReset = () => {
    setName("");
    setEmail("");
    setPassword("");
    setConfirmPassword("");
    setErrors({});
    setSuccess("");
  };
    


    return (
        <div style={{ maxWidth: "400px", margin: "30px auto", padding: "20px", border: "1px solid #ccc", borderRadius: "10px" }}>
      <h2 style={{ textAlign: "center" }}>Registration Form</h2>
      <form onSubmit={handleSubmit}>
        
        
        <label>Full Name:</label><br />
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="form-control"
        />
        {errors.name && <p style={{ color: "red" }}>{errors.name}</p>}
<br />
       
        <label>Email Address:</label><br />
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="form-control"
        />
        {errors.email && <p style={{ color: "red" }}>{errors.email}</p>}
<br />
        
        <label>Password:</label><br />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="form-control"
        />
        {errors.password && <p style={{ color: "red" }}>{errors.password}</p>}
<br />
        
        <label>Confirm Password:</label><br />
        <input
          type="password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          className="form-control"
        />
        {errors.confirmPassword && (
          <p style={{ color: "red" }}>{errors.confirmPassword}</p>
        )}
        

       
        <div style={{ textAlign: "center", marginTop: "10px" }}>
          <button type="submit" className="btn btn-primary" style={{ marginRight: "10px" }}>
            Submit
          </button>
          <button type="button" onClick={handleReset} className="btn btn-secondary">
            Reset
          </button>
        </div>
      </form>

    
      {success && (
        <p style={{ color: "green", textAlign: "center", marginTop: "10px" }}>
          {success}
        </p>
      )}
    </div>
    )
}

export default FormValidation





