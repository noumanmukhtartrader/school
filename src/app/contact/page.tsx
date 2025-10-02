const Contact = () => {
  return (
    <div className="max-w-lg mx-auto">
      <h2 className="text-2xl font-bold mb-4">Contact Us</h2>
      <form className="flex flex-col gap-4">
        <input type="text" placeholder="Student Name" className="border p-2 rounded" />
        <input type="email" placeholder="Parent Email" className="border p-2 rounded" />
        <textarea placeholder="Message" className="border p-2 rounded"></textarea>
        <button className="bg-green-600 text-white p-2 rounded hover:bg-green-700">
          Send Inquiry
        </button>
      </form>
    </div>
  );
};
export default Contact;
