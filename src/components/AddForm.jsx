import { useRef } from "react";

const AddForm = ({ onSubmit }) => {
  const inputRef = useRef(null);

  const handleSubmit = (e) => {
    const text = inputRef.current.value;
    e.preventDefault();
    if (text !== "") {
      onSubmit(text);
      inputRef.current.value = "";
    }
  };

  return (
    <>
      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-4 p-7  shadow-md"
      >
        <input
          type="text"
          ref={inputRef}
          className="flex-1 p-2 border-2 border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 "
          placeholder="Add a new task"
        />
        <button
          type="submit"
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Create
        </button>
      </form>
    </>
  );
};

export default AddForm;