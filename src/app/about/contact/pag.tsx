export default function Contact() {
  return (
    <div className="p-6 text-center">

      <h1 className="text-3xl font-bold mb-4">Join Membership 📝</h1>

      <form className="max-w-md mx-auto flex flex-col gap-4">

        <input
          type="text"
          placeholder="Your Name"
          className="p-2 border rounded"
        />

        <input
          type="email"
          placeholder="Email"
          className="p-2 border rounded"
        />

        <select className="p-2 border rounded">
          <option>Basic Membership</option>
          <option>Premium Membership</option>
        </select>

        <button className="bg-blue-600 text-white p-2 rounded hover:bg-blue-700">
          Join Now
        </button>

      </form>

    </div>
  );
}