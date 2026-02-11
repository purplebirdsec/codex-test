import { useEffect, useState } from "react";

import Nav from "./components/Nav"
import ListCast from "./components/ListCast"
import Modals from "./components/Modals";

import "@picocss/pico/css/pico.min.css";
import "@picocss/pico/css/pico.colors.css";
import "./App.css";

function App() {
  const name = 'Stargazers';
  const [cast, setCast] = useState([]);
  const [memberInfo, setMemberInfo] = useState(null);
  const [loadError, setLoadError] = useState('');

  useEffect(() => {
    let ignore = false;

    async function fetchCast() {
      try {
        const response = await fetch('cast.json');
        if (!response.ok) {
          throw new Error(`Could not load cast data (${response.status})`);
        }

        const data = await response.json();
        if (!ignore) {
          setCast(data);
          setLoadError('');
        }
      } catch (error) {
        if (!ignore) {
          setLoadError(error instanceof Error ? error.message : 'Failed to load cast data.');
        }
      }
    }

    fetchCast();

    return () => {
      ignore = true;
    };
  }, []);

  return (
    <div className="container">
      <Nav cast={cast} onChoice={(info) => { setMemberInfo(info) }} />
      <img src="images/group.svg" alt="StarGazers Group" />
      <hgroup>
        <h1>Meet the {name}</h1>
        <p>Members of an <b>intergalactic alliance</b> paving the way for peace and benevolence among all species. They are known for their enthusiasm for science, for their love of fun, and their dedication to education.</p>
      </hgroup>
      {loadError && <p role="alert">{loadError}</p>}
      {memberInfo &&
        <Modals
          member={memberInfo}
          handleClose={() => { setMemberInfo(null) }}
          handleChange={(info) => { setMemberInfo(cast[info]) }}
        />
      }
      <ListCast cast={cast} onChoice={(info) => { setMemberInfo(info) }} />
    </div>
  )
}

export default App;
