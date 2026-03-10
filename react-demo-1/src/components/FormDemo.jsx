import { useForm } from "react-hook-form";

function FormDemo() {
  const { register, handleSubmit } = useForm();

  const onSubmit = (data) => {
    console.log(data); // Logs { firstName: "...", email: "..." }
  };

  return (
    <div className="p-6 bg-gray-100 rounded shadow-md max-w-md mx-auto">
      <h2 className="text-2xl font-semibold mb-4">Form Demo</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* First Name Field */}
        <input
          type="text"
          {...register("firstName", { required: true })}
          placeholder="Enter first name"
          className="w-full px-3 py-2 border rounded focus:outline-none focus:ring focus:border-blue-400"
        />

        {/* Email Field */}
        <input
          type="email"
          {...register("email", { required: true })}
          placeholder="Enter email"
          className="w-full px-3 py-2 border rounded focus:outline-none focus:ring focus:border-blue-400"
        />

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition"
        >
          Submit
        </button>
      </form>
    </div>
  );
}

export default FormDemo;

