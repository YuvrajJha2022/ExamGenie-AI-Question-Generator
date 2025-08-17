import React, { createContext, useContext, useState } from "react";

const QuestionContext = createContext();

export const QuestionProvider = ({ children }) => {
  const [generated, setGenerated] = useState([]); // AI generated editable list
  const [selected, setSelected] = useState([]);   // selected for export/save
  const [paperConfig, setPaperConfig] = useState({ time: 60, marks: 100, shuffle: false });

  return (
    <QuestionContext.Provider value={{ generated, setGenerated, selected, setSelected, paperConfig, setPaperConfig }}>
      {children}
    </QuestionContext.Provider>
  );
};

export const useQ = () => useContext(QuestionContext);
