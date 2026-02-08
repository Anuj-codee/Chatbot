import { useEffect, useState } from "react";
import "./App.css";
import Answers from "./components/Answers";

function App() {
  const [question, setquestion] = useState("");
  const [messages, setmessages] = useState([]);
  const [recenthistory, setrecenthistory] = useState([]);

  useEffect(() => {
    const stored = localStorage.getItem("history");
    if (!stored) return;
    try {
      setrecenthistory(JSON.parse(stored));
    } catch {
      setrecenthistory([]);
    }
  }, []);

  const askQuestion = async () => {
    if (localStorage.getItem("history")) {
      let history = JSON.parse(localStorage.getItem("history"));
      history = [question, ...history];
      localStorage.setItem("history", JSON.stringify(history));
      setrecenthistory(history);
    }
    else {
      const history = [question];
      localStorage.setItem("history", JSON.stringify(history));
      setrecenthistory(history);
    }
    
    console.log(recenthistory)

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
    let textOutput = data.outputs?.find((item) => item.type === "text")?.text;
    textOutput = textOutput.split("* ");
    textOutput = textOutput.map((item) => item.trim());

    

    setmessages((prev) => [
      ...prev,
      { role: "bot", text: textOutput || "No response" },
    ]);
  };


  const clearhistory=()=>{
    localStorage.clear();
    setrecenthistory([]);
  }

  return (
    <>
      <div className="grid grid-cols-5 h-screen text-center text-white">
        <div className="col-span-1 bg-zinc-800 ">
          <h1 className="font-bold text-lg text-sky-500">CHATBOT</h1>
          <h1 className="text-white text-xl flex justify-center text-center">
            <span>History </span>
            <button onClick={clearhistory} className="pl-2 cursor-pointer"><svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="#e3e3e3"><path d="M312-144q-29.7 0-50.85-21.15Q240-186.3 240-216v-480h-48v-72h192v-48h192v48h192v72h-48v479.57Q720-186 698.85-165T648-144H312Zm336-552H312v480h336v-480ZM384-288h72v-336h-72v336Zm120 0h72v-336h-72v336ZM312-696v480-480Z"/></svg></button>
          </h1>
          <ul className="text-left overflow-auto text-sm">
            {
              recenthistory && recenthistory.map((item)=>(
                <li className="text-zinc-400 p-1 pl-5 cursor-pointer hover:bg-zinc-700 hover:text-zinc-200 truncate">{item}</li>
              ))
            }
          </ul>
        </div>

        <div className="col-span-4 flex flex-col h-screen">
          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-4 pb-28 text-left pt-4">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`mb-2 ${
                  msg.role === "user" ? "text-right" : "text-left mr-8"
                }`}
              >
                <span className="inline-block bg-zinc-700/70 px-4 py-2 rounded-lg">
                  {/* {msg.text} */}
                  <ul>
                    {Array.isArray(msg.text) ? (
                      msg.text.map((item, index) => (
                        <li key={index} index={index}>
                          <Answers ans={item} index={index} roleof={msg.role}/>
                        </li>
                      ))
                    ) : (
                      <li index={index} key={index}>
                        <Answers ans={msg.text} index={index} roleof={msg.role}/>
                      </li>
                    )}
                  </ul>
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
                onChange={(event) => setquestion(event.target.value)}
              />
              <button className="pr-5" onClick={askQuestion}>
                Ask
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
