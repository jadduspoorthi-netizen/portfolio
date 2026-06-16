import { useState } from "react";

function Contact() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const validate = () => {

    let newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    }

    if (!formData.email.includes("@")) {
      newErrors.email = "Enter valid email";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    }

    return newErrors;
  };

  const handleSubmit = (e) => {

    e.preventDefault();

    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
    }

    else {
      alert("Form Submitted Successfully");

      setFormData({
        name: "",
        email: "",
        message: "",
      });

      setErrors({});
    }
  };

  return (
    <section
      id="contact"
      className="py-20 px-8 bg-gray-950 text-white"
    >

      <h2 className="text-4xl font-bold text-center mb-12 text-cyan-400">
        Contact Me
      </h2>

      <div className="max-w-3xl mx-auto">

        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-6"
        >

          <div>

            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange}
              className="w-full p-4 rounded-xl bg-gray-800 outline-none"
            />

            {errors.name && (
              <p className="text-red-400 mt-2">
                {errors.name}
              </p>
            )}

          </div>

          <div>

            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              className="w-full p-4 rounded-xl bg-gray-800 outline-none"
            />

            {errors.email && (
              <p className="text-red-400 mt-2">
                {errors.email}
              </p>
            )}

          </div>

          <div>

            <textarea
              rows="6"
              name="message"
              placeholder="Enter your message"
              value={formData.message}
              onChange={handleChange}
              className="w-full p-4 rounded-xl bg-gray-800 outline-none"
            ></textarea>

            {errors.message && (
              <p className="text-red-400 mt-2">
                {errors.message}
              </p>
            )}

          </div>

          <button
            type="submit"
            className="bg-cyan-500 hover:bg-cyan-600 py-4 rounded-xl text-lg font-semibold transition duration-300"
          >
            Send Message
          </button>

        </form>

      </div>

    </section>
  );
}

export default Contact;