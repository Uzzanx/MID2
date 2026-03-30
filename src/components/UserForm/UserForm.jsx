
import React, { useState, useContext } from "react";
import { UserContext } from "../../context/UserContext";
import "./UserForm.css";

const UserForm = () => {
  const { addUser } = useContext(UserContext);
  const [form, setForm] = useState({ firstName: "", lastName: "", email: "" });
  const [errors, setErrors] = useState({});
  
  const validate = () => {
    const newErrors = {};
    if (!form.firstName) newErrors.firstName = "Введите имя";
    if (!form.lastName) newErrors.lastName = "Введите фамилию";
    if (!form.age) newErrors.age = "Введите возраст";
    if (!form.email.includes("@")) newErrors.email = "Не подходящий email";
    return newErrors;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    addUser({ ...form, age: 25, image: "https://via.placeholder.com/150" });
    setForm({ firstName: "", lastName: "", email: "" });
    setErrors({});
  };

  return (
    <form className="user-form" onSubmit={handleSubmit}>
      <input className="form-unput" name="firstName" value={form.firstName} onChange={handleChange} placeholder="First Name" />
      {errors.firstName && <span>{errors.firstName}</span>}
      <input className="form-unput" name="lastName" value={form.lastName} onChange={handleChange} placeholder="Last Name" />
      {errors.lastName && <span>{errors.lastName}</span>}
      <input className="form-unput" name="email" value={form.email} onChange={handleChange} placeholder="Email" />
      {errors.email && <span>{errors.email}</span>}
      <input className="form-unput" name="Age" value={form.age} onChange={handleChange} placeholder="Age" />
      {errors.age && <span>{errors.age}</span>}
      <button className="form-button" type="submit">Add User</button>
    </form>
  );
};
export default UserForm;