import { useEffect, useRef, useState } from "react";

function App() {
  const [input, setInput] = useState("");
  const [readOnly, setReadOnly] = useState(false);
  const [content, setContent] = useState("");
  const [lists, setLists] = useState([]);
  const inputRef = useRef(null);
  const [index, setIndex] = useState(null);

  useEffect(() => {
    const handleFocus = () => inputRef.current.focus();
    document.addEventListener("keydown", handleFocus);
    handleFocus();
    return () => document.removeEventListener("keydown", handleFocus);
  }, []);

  return (
    <div>
      <div className="bg-[url('/images/bg-desktop-dark.jpg')] fixed top-0 bg-no-repeat h-1/3 w-full -z-10 "></div>
      <div className="w-120 h-15  m-auto mb-5 rounded-sm text-[var(--purple-100)] bg-[var(--navy-900)]">
        <input
          style={{
            caretColor: "lime",
          }}
          className="w-80 h-full ml-10 p-5 focus:outline-none"
          type="text"
          ref={inputRef}
          value={input}
          onChange={(e) => {
            setInput(e.target.value);
          }}
          readOnly={readOnly}
          placeholder="Create a new todo..."
          required
          onKeyDown={(e) => {
            if (e.key === "Enter" && input) {
              e.preventDefault();
              if (index !== null) {
                const updated = [...lists];
                updated[index] = input;
                setLists(updated);
                setIndex(null);
              } else {
                setLists([...lists, input]);
              }
              setContent(input);
              setInput("");
            }
          }}
        />
      </div>

      <div className="w-120 m-auto rounded-sm text-[18px] text-[var(--purple-300)] p-3 bg-[var(--navy-900)]">
        {lists.length > 0 ? (
          <div className="max-h-80 overflow-y-auto custom-scrollbar">
            {lists.map((list, index) => (
              <div
                key={index}
                className="flex justify-between items-center mb-2 border-b border-dotted border-[var(--purple-600)]"
              >
                <span className="w-50 break-words">{list}</span>
                <span 
                  className="text-[15px] text-white bg-[var(--purple-700)] rounded-lg w-15 h-10 text-center pt-2 hover:bg-[var(--purple-800)] active:scale-90 duration-50 ease-in-out cursor-pointer"
                  onClick={() => {
                    setIndex(index);
                    setInput(list);
                  }}
                >
                  edit
                </span>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center text-var[var(--purple-600)]">
            No todo yet
          </div>
        )}

        <div className="text-sm flex justify-between w-full font-bold text-[var(--purple-600)]">
          <span>{lists.length} items left</span>
          <span>
            <span className="span-style">All</span>
            <span className="span-style">Active</span>
            <span className="span-style"> Completed</span>
          </span>
          <span className="span-style"> Clear Completed</span>
        </div>
      </div>
    </div>
  );
}

export default App;
