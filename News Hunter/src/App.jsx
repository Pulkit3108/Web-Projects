import React, { useState } from "react";
import Navbar from "./components/Navbar";
import News from "./components/News";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import LoadingBar from "react-top-loading-bar";
const App = () => {
  const pageSize = 9;
  const country = "in";
  const apiKey = import.meta.env.VITE_API_KEY;
  const [progress, setProgress] = useState(0);
  return (
    <div>
      <Router>
        <Navbar />
        <LoadingBar color="#f11946" height={3} progress={progress} />
        <Routes>
          <Route path="/" element={<Navigate replace to="/general" />} />
          <Route path="/general" element={<News
              setProgress={setProgress}
              apiKey={apiKey}
              pageSize={pageSize}
              country={country}
              category={"general"}
            />} />
          <Route path="/business" element={<News
              setProgress={setProgress}
              apiKey={apiKey}
              key={"business"}
              pageSize={pageSize}
              country={country}
              category={"business"}
            />} />
          <Route path="/technology" element={<News
              setProgress={setProgress}
              apiKey={apiKey}
              key={"technology"}
              pageSize={pageSize}
              country={country}
              category={"technology"}
            />} />
          <Route path="/entertainment" element={<News
              setProgress={setProgress}
              apiKey={apiKey}
              key={"entertainment"}
              pageSize={pageSize}
              country={country}
              category={"entertainment"}
            />} />
          <Route path="/sports" element={<News
              setProgress={setProgress}
              apiKey={apiKey}
              key={"sports"}
              pageSize={pageSize}
              country={country}
              category={"sports"}
            />} />
          <Route path="/health" element={<News
              setProgress={setProgress}
              apiKey={apiKey}
              key={"health"}
              pageSize={pageSize}
              country={country}
              category={"health"}
            />} />
          <Route path="/science" element={<News
              setProgress={setProgress}
              apiKey={apiKey}
              key={"science"}
              pageSize={pageSize}
              country={country}
              category={"science"}
            />} />
        </Routes>
      </Router>
    </div>
  );
};
export default App;
