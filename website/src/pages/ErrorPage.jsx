import { NavLink, useRouteError } from "react-router-dom";

export const ErrorPage = ()=>{
    const error = useRouteError();
    console.log(error)

    return (
        <>
        <h2>Oops! An error occured</h2>
        {error && <p>{error.data}</p>}
        <NavLink to="/">
        <button>Go Home</button>
        </NavLink>
        </>
    )
}




