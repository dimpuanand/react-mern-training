import { useForm } from "react-hook-form";

function UserForm() {
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = (data) => {
    console.log(data);
  };

  return (
    <div className="p-6 bg-gray-100 rounded shadow-md max-w-md mx-auto">
      <h1 className="text-2xl font-semibold mb-4">User Registration Form</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        
 {/* First Name Field with min is 4 , max length is 6  */}
        <input
          type="text"
          {...register("firstName", { required: true, maxLength: 6, minLength: 4 })}
          placeholder="Enter first name"
          className="w-full px-3 py-2 border rounded focus:outline-none focus:ring focus:border-blue-400"
        />
        {errors.firstName && (
          <p className="text-red-500 text-sm">First name is required.</p>
        )}


         {/* First Name Field */}
        <input
          type="text"
          {...register("lastName", { required: true })}
          placeholder="Enter last name"
          className="w-full px-3 py-2 border rounded focus:outline-none focus:ring focus:border-blue-400"
        />
        {errors.firstName && (
          <p className="text-red-500 text-sm">First name is required.</p>
        )}

        {/* Email Field */}
        <input
          type="email"
          {...register("email", { required: true })}
          placeholder="Enter email"
          className="w-full px-3 py-2 border rounded focus:outline-none focus:ring focus:border-blue-400"
        />
        {errors.email && (
          <p className="text-red-500 text-sm">Email is required.</p>
        )}

            {/* year of birth not before 2020*/}
        <input
          type="date"
          {...register("dateOfBirth", { required: true, max: "2020-01-01" })}
          className="w-full px-3 py-2 border rounded focus:outline-none focus:ring focus:border-blue-400"
        />
        {errors.dateOfBirth && (
          <p className="text-red-500 text-sm">Date of birth is required.</p>
        )}

        {/* Submit Button */}
        <button
          type="Add User"
          className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition"
        >
        Add User
        </button>
      </form>
            {/* table */}
      <table className="border-collapse w-full mt-6">
        <thead>
          <tr className="bg-gray-200">
            <th className="border px-4 py-2">First Name</th> 
            <th className="border px-4 py-2">Last Name</th> 
            <th className="border px-4 py-2">Email</th>
            <th className="border px-4 py-2">Date of Birth</th>
          </tr>
        </thead>
      </table>
    </div>
  );
}

export default UserForm;
