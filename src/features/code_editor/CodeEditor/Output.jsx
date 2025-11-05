import { useState } from "react";
import './CodeEditorMain.css';

const Output = ({isError ,output}) => {
  

  return (
    <div className="input-output-box" style={{height:"100%"}}>
      {/* <Button
        variant="outline-success"
        disabled={isLoading}
        onClick={runCode}
      >
        {isLoading ? <Spinner animation="border" size="sm" /> : "Run Code"}
      </Button> */}
      <div
        style={{
          height: "100%",
          color: isError ? "red" : "",
          border: "1px solid",
          borderRadius: "4px",
          borderColor: isError ? "red" : "#333",
          overflowY: "auto",
          backgroundColor: "#1d1e23",
        }}
      >
        {output
          ? output.map((line, i) => <div key={i}>{line}</div>)
          : 'Click "Run Code" to see the output here'}
      </div>
    </div>
  );
};

export default Output;