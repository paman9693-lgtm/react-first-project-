import {Link,Outlet} from "react-router-dom";
 
const Layout = () => {
  return (
    <>
       <Link to="home">Home</Link> |
       <Link to="about">About</Link>|
       <Link to="contact">Contact</Link> |
       <Link to="event-demo">Event demo</Link>

       <hr size="4" color="red"/>

       <Outlet />

       <hr size="4" color="red"/>
       www.mycollege.com
    </>
  );
};

export default Layout;