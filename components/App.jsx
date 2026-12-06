import React, { useState, useEffect } from "react";
import Heading from "./Heading.jsx";
import List from "./List.jsx";
import pi, { doublePi, triplePi } from "../math.js";

const firstName = "Вася";
const lastName = "Пупкин";
const luckyNumber = 10;

function FavoriteFood() {
  return (
    <>
      <h3>Моя любимая еда</h3>
      <ul>
        <li>Каша</li>
        <li>Яйца</li>
        <li>Салаты</li>
      </ul>
    </>
  );
}

function PersonalInfo() {
  return (
    <>
      <h3>
        Привет, {lastName} {firstName}!
      </h3>
      <p>Твоё счастливое число это {luckyNumber}</p>
    </>
  );
}

function StyledHeading() {
  return (
    <h3 style={{ color: "red", textAlign: "center" }}>
      Привет, {lastName} {firstName}!
    </h3>
  );
}

function PiNumbers() {
  return (
    <ul>
      <li>{pi}</li>
      <li>{doublePi()}</li>
      <li>{triplePi()}</li>
    </ul>
  );
}

function Greeting() {
  const hour = new Date().getHours();
  let greeting;

  if (hour < 6) {
    greeting = "Good Night";
  } else if (hour < 12) {
    greeting = "Good Morning";
  } else if (hour < 17) {
    greeting = "Good Afternoon";
  } else if (hour < 23) {
    greeting = "Good Evening";
  } else {
    greeting = "Good Night";
  }

  return <h3>{greeting}</h3>;
}

function Card(props) {
  return (
    <div className="card">
      <h3>{props.name}</h3>
      <img src={props.img} alt="Фотка" />
      <p>{props.tel}</p>
      <p>{props.email}</p>
    </div>
  );
}

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="counter">
      <h3>{count}</h3>
      <button onClick={() => setCount(count - 1)}>-</button>
      <button onClick={() => setCount(count + 1)}>+</button>
    </div>
  );
}

function Clock() {
  const [time, setTime] = useState(new Date().toLocaleTimeString("ru-RU"));

  function getTime() {
    setTime(new Date().toLocaleTimeString("ru-RU"));
  }

  useEffect(() => {
    const timer = setInterval(getTime, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="clock">
      <h1>{time}</h1>
      <button onClick={getTime}>Get Time</button>
    </div>
  );
}

function Hello() {
  const [name, setName] = useState("");
  const [heading, setHeading] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    setHeading(name);
  }

  return (
    <form className="hello" onSubmit={handleSubmit}>
      <h3>Hello {heading}</h3>
      <input
        type="text"
        value={name}
        onChange={(event) => setName(event.target.value)}
      />
      <button type="submit">Submit</button>
    </form>
  );
}

function App(props) {
  return (
    <main>
      <h1>Лабораторная работа №11 "ES6 + React.js"</h1>
      <h1>(А.А. Попов, гр. ПИз-231)</h1>

      <section>
        <h2>Задание 1: "React и JSX"</h2>
        <FavoriteFood />
      </section>

      <section>
        <h2>Задание 2: "Фигурные скобки в JSX и переменные</h2>
        <PersonalInfo />
      </section>

      <section>
        <h2>Задание 3: "Стили"</h2>
        <StyledHeading />
      </section>

      <section>
        <h2>Задание 4: "Компоненты (отрендерить дважды)"</h2>
        <Heading />
        <List />
        <List />
      </section>

      <section>
        <h2>Задание 5: "Модули"</h2>
        <PiNumbers />
      </section>

      <section>
        <h2>Задание 6: "Динамическое приветствие (добавил Good Evening)"</h2>
        <Greeting />
      </section>

      <section>
        <h2>Задание 7: "Пропсы"</h2>
        <Card
          name={props.contacts[0].name}
          img={props.contacts[0].img}
          tel={props.contacts[0].tel}
          email={props.contacts[0].email}
        />
        <Card
          name={props.contacts[1].name}
          img={props.contacts[1].img}
          tel={props.contacts[1].tel}
          email={props.contacts[1].email}
        />
      </section>

      <section>
        <h2>Задание 8: "Хуки!"</h2>
        <Counter />
      </section>

      <section>
        <h2>Задание 9: "Время"</h2>
        <Clock />
      </section>

      <section>
        <h2>Задание 10: "Hello"</h2>
        <Hello />
      </section>
    </main>
  );
}

export default App;
