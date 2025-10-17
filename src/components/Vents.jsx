import { useState, useEffect } from "react";
import { FaEdit, FaTrash, FaPaperPlane } from "react-icons/fa";

const Vent = () => {
  const [ventText, setVentText] = useState("");
  const [name, setName] = useState("");
  const [vents, setVents] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");
  const [nameInputs, setNameInputs] = useState({}); // Store name per comment
  const [showNameInput, setShowNameInput] = useState({}); // Track visibility of name input
  const [suggestionTexts, setSuggestionTexts] = useState({}); // Store suggestion per comment
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    fetch(`${import.meta.env.VITE_BACKEND_URL}/api/vent`)
      .then((res) => res.json())
      .then((data) => setVents(data))
      .catch((err) => console.error(err));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (ventText.trim() === "" || name.trim() === "") return;
    const newVent = { name, text: ventText };
    const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/vent`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newVent),
    });
    if (res.ok) {
      const savedVent = await res.json();
      setVents([savedVent, ...vents]);
      setVentText("");
      setName("");
    }
  };

  const handleEdit = async (id, storedName) => {
    if (!nameInputs[id] || nameInputs[id] !== storedName) {
      setErrorMsg({
        ...errorMsg,
        [id]: "Please enter your correct name first.",
      });
      return;
    }
    setErrorMsg({ ...errorMsg, [id]: "" });

    const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/vent/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: editText }),
    });

    if (res.ok) {
      const updatedVent = await res.json();
      setVents(vents.map((vent) => (vent._id === id ? updatedVent : vent)));
      setEditingId(null);
      setShowNameInput({ ...showNameInput, [id]: false }); // Hide name input after successful edit
      setNameInputs({ ...nameInputs, [id]: "" }); 
    }
  };

  const handleDelete = async (id, storedName) => {
    if (!nameInputs[id] || nameInputs[id] !== storedName) {
      setErrorMsg((prev) => ({
        ...prev,
        [id]: "Please enter your correct name first.",
      }));
      return;
    }

    try {
      const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/vent/${id}`, {
        method: "DELETE",
      });

      if (!res.ok) {
        throw new Error("Failed to delete the vent");
      }

      setVents((prevVents) => prevVents.filter((vent) => vent._id !== id));
      setShowNameInput((prev) => ({ ...prev, [id]: false })); // Hide name input
      setNameInputs((prev) => ({ ...prev, [id]: "" })); // Clear name input field
      setErrorMsg((prev) => ({ ...prev, [id]: "" })); // Clear error message
    } catch (error) {
      console.error("Error deleting vent:", error);
      setErrorMsg((prev) => ({
        ...prev,
        [id]: "Something went wrong. Try again.",
      }));
    }
  };

  const handleSuggestionSubmit = async (id) => {
    if (!suggestionTexts[id] || suggestionTexts[id].trim() === "") return;
    const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/vent/${id}/suggestion`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: suggestionTexts[id] }),
    });

    if (res.ok) {
      const updatedVent = await res.json();
      setVents(vents.map((vent) => (vent._id === id ? updatedVent : vent)));
      setSuggestionTexts({ ...suggestionTexts, [id]: "" });
    }
  };

  return (
    <section className="bg-gray-900 text-white min-h-screen py-25 px-6 mt-12">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-4xl font-bold text-gradient">
          Vent Your Frustration
        </h2>
        <form onSubmit={handleSubmit} className="mt-6">
          <input
            type="text"
            placeholder="Enter your name..."
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full p-3 mb-3 text-lg text-gray-900 bg-gray-100 rounded-lg"
            required
          />
          <textarea
            className="w-full h-32 p-4 text-lg text-gray-900 bg-gray-100 rounded-lg"
            placeholder="Type your frustration here..."
            value={ventText}
            onChange={(e) => setVentText(e.target.value)}
            required
          />
          <button
            type="submit"
            className="mt-4 px-6 py-3 bg-red-600 hover:bg-red-700 rounded-lg"
          >
            Vent Now
          </button>
        </form>
        <p className="mt-10 rounded-lg text-lg font-semibold">
          Note: "We will not display your name. Are you satisfied?"
        </p>
      </div>

      {vents.length > 0 && (
        <div className="max-w-3xl mx-auto mt-12">
          <h3 className="text-2xl font-bold text-center">🔥 Recent Vents</h3>
          <div className="mt-6 space-y-4">
            {vents.map((vent) => (
              <div
                key={vent._id}
                className="p-4 bg-gray-800 rounded-lg shadow-md"
              >
                <p className="text-gray-300">"{vent.text}"</p>
                <span className="block text-sm text-gray-500 mt-2">
                  | {new Date(vent.time).toLocaleString()}
                </span>

                <div className="mt-3 flex items-center">
                  <FaEdit
                    onClick={() => {
                      setShowNameInput({ ...showNameInput, [vent._id]: true });
                      setEditingId(vent._id);
                      setEditText(vent.text);
                    }}
                    className="text-blue-500 cursor-pointer text-lg mx-2"
                  />
                  <FaTrash
                    onClick={() => {
                      if (!showNameInput[vent._id]) {
                        setShowNameInput((prev) => ({
                          ...prev,
                          [vent._id]: true,
                        })); // Show name input first
                      } else {
                        handleDelete(vent._id, vent.name); // Call delete function if name input is already visible
                      }
                    }}
                    className="text-red-500 cursor-pointer text-lg"
                  />
                </div>

                {/* Name input field (visible only when Edit or Delete is clicked) */}
                {showNameInput[vent._id] && (
                  <input
                    type="text"
                    placeholder="Enter your name to edit/delete"
                    value={nameInputs[vent._id] || ""}
                    onChange={(e) =>
                      setNameInputs({
                        ...nameInputs,
                        [vent._id]: e.target.value,
                      })
                    }
                    required
                    className="p-2 text-white-900 rounded-lg mt-2 w-full"
                  />
                )}

                {editingId === vent._id && (
                  <div className="mt-2">
                    <input
                      type="text"
                      className="w-full p-2 text-white-900 rounded-lg"
                      value={editText}
                      onChange={(e) => setEditText(e.target.value)}
                    />
                    <button
                      onClick={() => handleEdit(vent._id, vent.name)}
                      className="mt-2 px-4 py-2 bg-green-500 hover:bg-green-600 rounded-lg"
                    >
                      Save
                    </button>
                  </div>
                )}

                {errorMsg[vent._id] && (
                  <p className="text-red-500">{errorMsg[vent._id]}</p>
                )}

                <div className="mt-4">
                  <h4 className="text-lg font-semibold">
                    💬 Suggestions & Support
                  </h4>
                  {vent.suggestions &&
                    vent.suggestions.map((suggestion, index) => (
                      <p key={index} className="text-gray-400 mt-1">
                        - {suggestion.text}
                      </p>
                    ))}
                  <textarea
                    className="w-full p-2 mt-2 text-gray-900 bg-gray-100 rounded-lg"
                    placeholder="Share your support or suggestions..."
                    value={suggestionTexts[vent._id] || ""}
                    onChange={(e) =>
                      setSuggestionTexts({
                        ...suggestionTexts,
                        [vent._id]: e.target.value,
                      })
                    }
                  />
                  <button
                    onClick={() => handleSuggestionSubmit(vent._id)}
                    className="mt-2 px-4 py-2 bg-green-500 hover:bg-green-600 rounded-lg flex items-center"
                  >
                    <FaPaperPlane className="mr-2" /> Submit
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

export default Vent;
