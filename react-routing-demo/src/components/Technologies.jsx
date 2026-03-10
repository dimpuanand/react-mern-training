import { NavLink ,Outlet} from "react-router";

function Technoilogies() {
  return (
    <div className="mt-10">
      <ul className="flex justify-around text-2xl">
        <li>
          <NavLink to="java">Java</NavLink>
        </li>
        <li>
          <NavLink to="nodejs">Nodejs</NavLink>
        </li>
        <li>
          <NavLink to="vue">Vue</NavLink>
        </li>
      </ul>

      {/* Placeholder for childrem of Technologies */}
      <Outlet />
    </div>
  );
}

export default Technoilogies;