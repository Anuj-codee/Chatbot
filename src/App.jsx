import { useState } from "react";
import "./App.css";

function App() {
  const [question, setquestion] = useState("");
  const [messages, setmessages] = useState([]);
  const askQuestion = async () => {
    if (!question.trim()) return;

    setmessages((prev) => [...prev, { role: "user", text: question }]);
    const res = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/interactions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": import.meta.env.VITE_GEMINI_API_KEY,
        },
        body: JSON.stringify({
          model: "gemini-2.5-flash-lite",
          input: question,
        }),
      },
    );

    const data = await res.json();
    const textOutput = data.outputs?.find((item) => item.type === "text")?.text;

    setmessages((prev) => [
      ...prev,
      { role: "bot", text: textOutput || "No response" },
    ]);
  };

  return (
    <>
      <div className="grid grid-cols-5 h-screen text-center text-white">
        <div className="col-span-1 bg-zinc-800 ">CHATBOT</div>

        <div className="col-span-4 flex flex-col h-screen">
          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-4 pb-28 text-left">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`mb-2 ${
                  msg.role === "user" ? "text-right" : "text-left"
                }`}
              >
                <span className="inline-block bg-zinc-700/70 px-4 py-2 rounded-lg">
                  {msg.text}
                </span>
              </div>
            ))}
          </div>

          {/* Input bar */}
          <div className="sticky bottom-0 bg-zinc-800/60 backdrop-blur-md py-3">
            <div className="bg-zinc-800/60 w-1/2 m-auto rounded-4xl p-1 border border-zinc-500 flex">
              <input
                className="h-full w-full p-3 bg-transparent outline-none text-white placeholder-zinc-400"
                placeholder="Ask me Anything"
                onChange={(event)=>setquestion(event.target.value)}
              />
              <button className="pr-5" onClick={askQuestion}>Ask</button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
