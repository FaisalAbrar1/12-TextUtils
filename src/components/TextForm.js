import React, { useState } from "react";

function TextForm(props) {
  const [text, setText] = useState("");
  // text="abcddef"//wrong way to change the state
  // setText("abcddef")//correct way to change the state
  const [isBold, setIsBold] = useState(false);

  const handleUpClick = () => {
    // console.log("UpperCase was clicked + text");
    let newText = text.toUpperCase();
    setText(newText);
    props.showAlert("Converted to UpperCase", "success")
  };
  const handleLoClick = () => {
    // console.log("UpperCase was clicked + text");
    let newText = text.toLowerCase();
    setText(newText);
    props.showAlert("converted to LowerCase", "success")
  };
  const handleOnChange = (event) => {
    // console.log("On change");
    setText(event.target.value);
  };
  const handleBoldClick = () => {
    setIsBold(!isBold);
    props.showAlert("Text in Bold", "success")
  };
  const handleClearClick = () => {
    setText("");
    props.showAlert("Text Cleared", "success")
  };

  const handleReverseClick = () => {
    let newText = text.split("").reverse().join(""); // split into array, reverse, join back
    setText(newText);
    props.showAlert("Text has been reversed", "success")
  };

  const handleCopyBtn = () => {
    // let text = document.getElementById("exampleFormControlTextarea1");
    // text.select();
    navigator.clipboard.writeText(text);
    // document.getSelection().removeAllRanges();
    props.showAlert("Copied to Clipboard", "success")
  };

  const handleExtraSpaces = () => {
    let newText = text.split(/[ ]+/);
    setText(newText.join(" "));
    props.showAlert("Extra spaces has been removed ", "success")
  };
  return (
    <>
      <div className="container" style={{color:props.mode === 'dark' ? 'white': '#042743'}}>
        <h1 className="mb-4">{props.heading} </h1>
        <div className="mb-3">
          <textarea
            className="form-control"
            value={text}
            onChange={handleOnChange}
            style={{backgroundColor:props.mode === 'dark' ? '#2d3b8eff': 'white',
              color:props.mode === 'dark' ? 'white': '#042743'
            }}
            id="exampleFormControlTextarea1"
            rows="8"
          ></textarea>
        </div>
        <button disabled={text.length===0} className="btn btn-primary mx-1 my-1" onClick={handleUpClick}>
          Convert to UpperCase
        </button>

        <button disabled={text.length===0} className="btn btn-primary mx-1 my-1" onClick={handleLoClick}>
          Convert to LowerCase
        </button>

        <button disabled={text.length===0} className="btn btn-primary mx-1 my-1" onClick={handleClearClick}>
          Clear Text
        </button>

        <button disabled={text.length===0} className="btn btn-primary mx-1 my-1" onClick={handleBoldClick}>
          {isBold ? "Unbold Text" : "Bold Text"}
        </button>

        <button disabled={text.length===0} className="btn btn-primary mx-1 my-1" onClick={handleReverseClick}>
          Reverse Text
        </button>

        <button disabled={text.length===0} className="btn btn-primary mx-1 my-1" onClick={handleCopyBtn}>
          Copy Btn
        </button>

        <button disabled={text.length===0} className="btn btn-primary mx-1 my-1" onClick={handleExtraSpaces}>
          Remove Extra Spaces
        </button>
      </div>
      <div className="container my-3 "style={{color:props.mode === 'dark' ? 'white': '#042743'}}>
        <h2>your text summary</h2>
        <p>
          {text.trim().split(/\s+/).filter((element) => element.length !== 0).length} words , {text.length} characters
        </p>
        <p>{0.008 * text.trim().split(/\s+/).filter((element) => element.length !== 0).length} Minutes read</p>
        <h2>preview</h2>
        <p style={{ fontWeight: isBold ? "bold" : "normal" }}>{text.length>0?text:"Nothing to preview"}</p>
      </div>
    </>
  );
}

export default TextForm;
