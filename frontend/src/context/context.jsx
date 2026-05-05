import { createContext, useState } from "react";

const SpreadContext = createContext();

export const SpreadProvider = ({ children }) => {
  const [files, setFiles] = useState([]);        // sent messages
  const [previewFile, setPreviewFile] = useState(null); // before send
  const [selectedUser,setSelectedUser]=useState(null);
  const [change, setChange]=useState(null)

  return (
    <SpreadContext.Provider
      value={{ files, setFiles, previewFile, setPreviewFile,setSelectedUser,selectedUser,change,setChange }}
    >
      {children}
    </SpreadContext.Provider>
  );
};

export default SpreadContext;
