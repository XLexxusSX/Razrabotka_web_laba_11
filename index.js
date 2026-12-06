import React from "react";
import ReactDOM from "react-dom";
import App from "./components/App.jsx";

const contacts = [
  {
    name: "Дарья Дмитриева",
    img: "https://sun9-56.vkuserphoto.ru/s/v1/ig1/oe5xMlyGv3rn6nX9G2m2kRT3OzHWK9Td4RvEaGWl-Rg536pKopS2FBnm3JAupddcL2WUxsVt7DU.jpg?quality=96&as=32x21,48x32,72x48,108x72,160x107,240x160,360x240,480x320,540x360,640x426,720x480,1080x720,1280x853&from=bu&u=wUvC64Ka5lWCphjgX5NNtp-6qNEJSMb0F67GseYN5UE&cs=1280x0",
    tel: "+7 012 345-67-89",
    email: "darya_dmitrieva@glavpochtamt.ru",
  },
  {
    name: "Олег Долгополов",
    img: "https://sun9-82.vkuserphoto.ru/s/v1/ig1/uId9cpMJPwDMBa0-S-QehNbUAcUNPok7A59VMmXsu5OMLFz8Uq1CayZ71amw-wLyMeWrO6S1jHvl6w.jpg?quality=96&as=32x43,48x64,72x96,108x144,160x213,240x320,360x480,480x640,540x720,640x853,720x960,1080x1440,1280x1707,1440x1920,1536x2048&from=bu&u=Uy0inD9kv_dqYYOZTqVuQdp6g-1DQDv7kdUBdnVj8mM&cs=1536x0",
    tel: "+7 098 765-43-21",
    email: "oleg_dolgopolov@glavpochtamt.ru",
  },
];

ReactDOM.render(
  React.createElement(App, { contacts: contacts }),
  document.getElementById("root"),
);
