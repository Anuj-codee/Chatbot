import { useEffect, useRef, useState } from "react";
import "./App.css";
import Answers from "./components/Answers";


function App() {
  const [question, setquestion] = useState("");
  const [messages, setmessages] = useState([]);
  const [recenthistory, setrecenthistory] = useState([]);
  const [selecthistory, setselecthistory] = useState("");
  const [loader,setloader]=useState(false);
  const scrollToans=useRef();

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
    if (!question && !selecthistory) {
      return false;
    }

    if (question) {
      if (localStorage.getItem("history")) {
        let history = JSON.parse(localStorage.getItem("history"));
        history = [question, ...history];
        localStorage.setItem("history", JSON.stringify(history));
        setrecenthistory(history);
      } else {
        const history = [question];
        localStorage.setItem("history", JSON.stringify(history));
        setrecenthistory(history);
      }
    }

    //console.log(recenthistory)

    if (!(question.trim() || selecthistory)) return;
    setmessages((prev) => [...prev, { role: "user", text: question?question:selecthistory }]);
    setloader(true);
    const res = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/interactions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": import.meta.env.VITE_GEMINI_API_KEY,
        },
        body: JSON.stringify({
          model: "gemini-2.5-flash",
          input: question?question:selecthistory,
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
    setquestion("");
    setselecthistory('');

    setTimeout(()=>{
      scrollToans.current.scrollTop=scrollToans.current.scrollHeight;
    },500)

    setloader(false);
  };

  const clearhistory = () => {
    localStorage.clear();
    setrecenthistory([]);
  };

  const isEnter = (event) => {
    if (event.key == "Enter") {
      askQuestion();
    }
  };

  useEffect(() => {
    askQuestion();
  }, [selecthistory]);

  return (
    <>
      <div className="grid grid-cols-5 h-screen text-center text-white">
        <div className="col-span-1 bg-zinc-800 ">
          <h1 className="font-bold text-2xl text-sky-500">CHATBOT</h1>
          <h1 className="text-white text-xl flex items-center pl-5">
            <span className="pt-2">Recent searches </span>
            <button onClick={clearhistory} className="pl-2 pt-2 cursor-pointer">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                height="20px"
                viewBox="0 -960 960 960"
                width="20px"
                fill="#e3e3e3"
              >
                <path d="M312-144q-29.7 0-50.85-21.15Q240-186.3 240-216v-480h-48v-72h192v-48h192v48h192v72h-48v479.57Q720-186 698.85-165T648-144H312Zm336-552H312v480h336v-480ZM384-288h72v-336h-72v336Zm120 0h72v-336h-72v336ZM312-696v480-480Z" />
              </svg>
            </button>
          </h1>
          <ul className="text-left overflow-auto text-sm">
            {recenthistory &&
              recenthistory.map((item, index) => (
                <li
                  onClick={() => setselecthistory(item)}
                  key={index}
                  className="text-zinc-400 p-1 pl-5 cursor-pointer hover:bg-zinc-700 hover:text-zinc-200 truncate"
                >
                  {item}
                </li>
              ))}
          </ul>
        </div>

        <div className="col-span-4 flex flex-col h-screen">
          {/* Messages */}
          <div ref={scrollToans} className="flex-1 overflow-y-auto px-4 pb-28 text-left pt-4">

          {
            loader ? (
            <div role="status">
    <svg aria-hidden="true" className="w-8 h-8 text-neutral-tertiary animate-spin fill-brand" viewBox="0 0 100 101" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z" fill="currentColor"/>
        <path d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z" fill="currentFill"/>
    </svg>
    <span className="sr-only">Loading...</span>
            </div>
            ) : null
          }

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
                          <Answers ans={item} index={index} roleof={msg.role} />
                        </li>
                      ))
                    ) : (
                      <li index={index} key={index}>
                        <Answers
                          ans={msg.text}
                          index={index}
                          roleof={msg.role}
                        />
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
                value={question}
                onKeyDown={isEnter}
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
