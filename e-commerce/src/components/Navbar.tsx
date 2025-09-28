import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "../store/store";
import { logout } from "../features/authSlice";
import { Link } from "react-router-dom";

export const Navbar = () => {
  const user = useSelector((state: RootState) => state.auth.user);
  const dispatch = useDispatch();

  return (
    <nav className="bg-blue-500 p-4 text-white flex justify-between items-center">
      <Link to="/" className="font-bold text-xl">E-Shop</Link>
      <div className="flex gap-4 items-center">
        <Link to="/products">Products</Link>
        {user ? (
          <>
            <span>{user.name}</span>
            <button onClick={() => dispatch(logout())} className="bg-red-500 px-3 py-1 rounded hover:bg-red-600">
              Logout
            </button>
          </>
        ) : (
          <Link to="/login">Login</Link>
        )}
      </div>
    </nav>
  );
};
