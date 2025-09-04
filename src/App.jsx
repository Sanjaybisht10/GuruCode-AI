import { BrowserRouter, Route, Routes } from "react-router-dom";
import Body from "./components/Body";
import Chat from "./components/Chat";
import PersonaBody from "./components/PersonaBody"

export default function App() {
  return (
    <BrowserRouter basename="/">
      <Routes>
        <Route path="/" element={<Body />}>
          <Route index element={<PersonaBody />} />
          <Route path="chat/:targetUserId" element={<Chat />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
