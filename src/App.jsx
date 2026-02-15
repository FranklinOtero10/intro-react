import { useState } from "react";
import Controls from "./components/Controls";
import Counter from "./components/Counter";
import Props from "./components/Props";
import InputTxt from "./components/InputTxt";
import Form from "./components/Form";
import MessageConditional from "./components/MessageConditional";
import Session from "./components/Session";
import ConsoleMessage from "./components/ConsoleMessage";
import CounterEffect from "./components/CounterEffect";
import Api from "./components/Api";

function App() {

  const [counter, setCounter] = useState(0);

  const name = 'Tony';
  const lastName = 'Stark';

  return (
    <>
      <Props name={name} lastName={lastName} />
      <hr />
      <Counter counter={counter} />
      <Controls setCounter={setCounter} />
      <hr />
      <InputTxt />
      <hr />
      <Form />
      <hr />
      <MessageConditional />
      <hr />
      <Session />
      <hr />
      <ConsoleMessage/>
      <hr />
      <CounterEffect/>
      <hr />
      <Api/>
    </>
  )
}

export default App
