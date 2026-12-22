import { useForm } from "react-hook-form";

function ReactHookForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    console.log(data);
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-5 shadow-lg">
      <form onSubmit={handleSubmit(onSubmit)}>
        <input
          type="text"
          placeholder="Enter your name"
          className="border p-2 w-full mb-2"
          {...register("name", {
            required: "Name is required",
            minLength: {
              value: 3,
              message: "Minimum 3 character is required",
            },
          })}
        />

        {errors.name && <p className="text-red-500">{errors.name.message}</p>}

        <input
          type="email"
          placeholder="Enter your email"
          className="border p-2 w-full mb-2"
          {...register("email", {
            required: "Email is required",
            pattern: {
              value: /^[a-z.a-z]+@[a-z]{3,5}.[a-z]{2,4}$/,
              message: "Enter a valid email address",
            },
          })}
        />

        {errors.email && <p className="text-red-500">{errors.email.message}</p>}

        <input
          type="text"
          placeholder="Enter your phone number"
          className="border p-2 w-full mb-2"
          {...register("phone", {
            required: "Phone number is required",
            pattern: {
              value: /^[0-9]{10}$/,
              message: "Enter a valid 10 digit number",
            },
          })}
        />

        {errors.phone && <p className="text-red-500">{errors.phone.message}</p>}

        <button
          type="submit"
          className="bg-blue-500 text-white p-2 w-full mt-4"
        >
          Submit
        </button>
      </form>
    </div>
  );
}

export default ReactHookForm;
